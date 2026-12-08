import { Ionicons } from "@expo/vector-icons";
import { RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync, useAudioRecorder, useAudioRecorderState } from "expo-audio";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Alert, Animated, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { sendRecording } from "../api/speech_text";
import { products } from "../data/products";

// statuses
type Status = "idle" | "listening" | "searching" | "results" | "notHeard" | "noResults";

// heading text for each state
const headingText: Record<Status, string> = {
  idle: "What are you looking for today?",
  listening: "I’m listening",
  searching: "Searching...",
  results: "Here's what I found",
  notHeard: "Sorry, I didn't catch that",
  noResults: "I couldn't find that",
};

// ignore filler words
const skipWords = ["the", "and", "for", "some", "want", "need", "can", "you", "find", "get", "please", "looking"];

// products that match any word they said/typed
function findMatches(text: string) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ") // drop punctuation
    .split(/\s+/)
    .filter((w) => w.length > 2 && !skipWords.includes(w))
    .map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w)); // drop plural

  return products.filter((p) => {
    const info = `${p.name} ${p.category} ${p.title}`.toLowerCase();
    return words.some((w) => info.includes(w));
  });
}

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [status, setStatus] = useState<Status>("idle");
  const [typing, setTyping] = useState(false);
  const [query, setQuery] = useState("");

  const recorder = useAudioRecorder({ ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true });
  const recorderState = useAudioRecorderState(recorder, 100); // checks the volume every 100ms

  // volume from 0 (quiet) to 1 (loud), circle grows with it
  const volume = Math.max(0, (recorderState.metering ?? -60) + 60) / 60;
  const circleSize = 150 + volume * 40;

  // slides the circle to the new size instead of jumping
  const pulse = useRef(new Animated.Value(150)).current;
  useEffect(() => {
    Animated.timing(pulse, { toValue: circleSize, duration: 200, useNativeDriver: true }).start();
  }, [circleSize]);

  // show searching then results or no results
  function showResults(text: string) {
    setQuery(text);
    setStatus("searching");
    setTimeout(() => {
      setStatus(findMatches(text).length > 0 ? "results" : "noResults");
    }, 1500);
  }

  async function startListening() {
    const permission = await requestRecordingPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Microphone is off", "You can type what you're looking for instead.");
      setTyping(true);
      return;
    }
    await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
    await recorder.prepareToRecordAsync();
    recorder.record();
    setStatus("listening");
  }

  async function stopListening() {
    setStatus("searching");
    await recorder.stop();
    //  recording mode off
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });

    // send to ElevenLabs
    try {
      const heard = await sendRecording(recorder.uri!);
      if (!heard || heard.trim() === "") {
        setStatus("notHeard");
        return;
      }
      setQuery(heard);
      setStatus(findMatches(heard).length > 0 ? "results" : "noResults");
    } catch {
      setStatus("notHeard");
    }
  }

  async function cancelListening() {
    await recorder.stop();
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
    setStatus("idle");
  }

  function handleMicPress() {
    if (status === "listening") stopListening();
    else startListening();
  }

  function handleTypedSearch() {
    if (query.trim() === "") return;
    setTyping(false);
    showResults(query);
  }

  // 3 closest matches
  const shownProducts = findMatches(query).slice(0, 3);

  let heading = headingText[status];
  if (typing && status === "idle") heading = "Type what you are looking for";

  // Searching + results
  if (status === "searching" || status === "results") {
    return (
      <View className="flex-1 bg-white">
        {/* Back  */}
        <View className="px-6" style={{ paddingTop: insets.top + 16 }}>
          <Pressable
            onPress={() => setStatus("idle")}
            className="self-start flex-row items-center h-[44px] px-3 rounded-full gap-1 bg-[#DCEFD8]"
          >
            <Ionicons name="chevron-back" size={20} color="#173F27" />
            <Text className="text-[18px] font-bold text-[#173F27]">Back</Text>
          </Pressable>
        </View>

        {/* Heading + mascot*/}
        <View className="flex-row items-end px-6 mt-12" style={{ zIndex: 0 }}>
          <View className="flex-1 items-center mb-24">
            <Text className="text-[26px] font-bold text-center text-[#173F27]">{heading}</Text>
            {/* what it heard */}
            {status === "results" && (
              <Text className="text-[18px] text-center text-[#173F27] mt-2">You said: “{query}”</Text>
            )}
          </View>
          <Image
            source={require("../../assets/images/mascot.png")}
            style={{ width: 120, height: 160 }}
            resizeMode="contain"
          />
        </View>

        {/* Green card */}
        <View
          className="flex-1 rounded-t-[32px] px-6 pt-10 bg-[#8BC585]"
          style={{ marginTop: -40, zIndex: 1, elevation: 1, paddingBottom: insets.bottom + 24 }}
        >
          {status === "searching" ? (
            // grey placeholder
            <View className="gap-4">
              {[0, 1, 2].map((i) => (
                <View
                  key={i}
                  className="flex-row items-center bg-white rounded-2xl p-3 animate-pulse"
                >
                  <View className="w-[60px] h-[76px] rounded-lg bg-[#E3E3E3]" />
                  <View className="flex-1 ml-3 gap-2">
                    <View className="h-4 w-3/4 rounded-full bg-[#E3E3E3]" />
                    <View className="h-4 w-1/2 rounded-full bg-[#E3E3E3]" />
                    <View className="h-4 w-1/4 rounded-full bg-[#E3E3E3]" />
                  </View>
                  <View className="w-[64px] h-[44px] rounded-full bg-[#E3E3E3] ml-3" />
                </View>
              ))}
            </View>
          ) : (
            <ScrollView
              contentContainerClassName="gap-4 pb-4"
              contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
            >
              {/* Result rows */}
              {shownProducts.map((item) => (
                <Pressable
                  key={item.id}
                  onPress={() => router.push(`/product/${item.id}`)}
                  className="flex-row items-center bg-white rounded-2xl p-3"
                >
                  <Image source={item.image} style={{ width: 60, height: 76 }} resizeMode="contain" />
                  <View className="flex-1 ml-3">
                    <Text className="text-[18px] font-bold text-[#173F27]">{item.name}</Text>
                    <Text className="text-[16px] font-semibold text-[#173F27]">
                      {item.cartName.replace(item.name, "").trim()}
                    </Text>
                    <Text className="text-[18px] font-bold text-[#173F27]">${item.price.toFixed(2)}</Text>
                  </View>
                  <View className="h-[44px] px-4 rounded-full items-center justify-center bg-[#2F7A3A] ml-3">
                    <Text className="text-[18px] font-bold text-white">View</Text>
                  </View>
                </Pressable>
              ))}

              <Pressable
                onPress={() => {
                  setQuery("");
                  setStatus("idle");
                }}
                className="self-center w-full max-w-[280px] h-[60px] rounded-2xl items-center justify-center bg-white mt-6"
              >
                <Text className="text-[22px] font-bold text-[#2F7A3A]">Search again</Text>
              </Pressable>
            </ScrollView>
          )}
        </View>
      </View>
    );
  }

  const isError = status === "notHeard" || status === "noResults";

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-[#8BC585]"
    >
      <View className="flex-1 px-6" style={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 }}>
        {/* Back */}
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace("/home"))}
          className="self-start flex-row items-center h-[44px] px-3 rounded-full gap-1 bg-white"
        >
          <Ionicons name="chevron-back" size={20} color="#173F27" />
          <Text className="text-[18px] font-bold text-[#173F27]">Back</Text>
        </Pressable>

        {/* Heading*/}
        <View className="h-[76px] justify-center mt-10">
          <Text className="text-[28px] font-bold text-center text-[#173F27]">{heading}</Text>
          {/* no results: show what it heard */}
          {status === "noResults" && (
            <Text className="text-[18px] text-center text-[#173F27] mt-1">You said: “{query}”</Text>
          )}
        </View>

        {/* Mascot */}
        <Image
          source={
            status === "listening"
              ? require("../../assets/images/mascotlisteningbubble.png")
              : require("../../assets/images/mascotinbubble.png")
          }
          className="self-center -mt-4"
          style={typing ? { width: 200, height: 150 } : { width: 340, height: 280 }}
          resizeMode="contain"
        />

        {typing ? (
          /* Typing option */
          <View className="flex-1 items-center pt-6">
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="For example: cereal"
              returnKeyType="search"
              onSubmitEditing={handleTypedSearch}
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="none"
              autoComplete="off"
              className="w-full h-[56px] text-[18px] text-[#173F27] bg-white border-2 border-[#2F7A3A] rounded-full px-5"
            />
            <Pressable
              onPress={handleTypedSearch}
              className="w-full max-w-[300px] h-[60px] rounded-2xl items-center justify-center bg-[#2F7A3A] mt-5"
            >
              <Text className="text-[20px] font-bold text-white">Search</Text>
            </Pressable>
            <Pressable onPress={() => setTyping(false)} className="mt-4 py-2">
              <Text className="text-[18px] font-bold underline text-[#173F27]">
                Use the microphone instead
              </Text>
            </Pressable>
          </View>
        ) : (
          /* Mic button */
          <View className="flex-1 items-center justify-center pt-4">
            <View className="items-center justify-center" style={{ width: 190, height: 190, margin: -20 }}>
              {/* pulse circle while listening */}
              {status === "listening" && (
                <Animated.View
                  style={{ position: "absolute", backgroundColor: "#DCEFD8", width: 190, height: 190, borderRadius: 95, transform: [{ scale: Animated.divide(pulse, 190) }] }}
                />
              )}
              <Pressable onPress={handleMicPress}>
                <Image
                  source={
                    status === "listening"
                      ? require("../../assets/images/mic-green-active.png")
                      : require("../../assets/images/mic-green-inactive.png")
                  }
                  style={{ width: 150, height: 150 }}
                  resizeMode="contain"
                />
              </Pressable>
            </View>

            <Text className="text-[26px] font-bold text-[#173F27] mt-5">
              {status === "listening" ? "Tap when done" : isError ? "Tap to try again" : "Tap to speak"}
            </Text>

            <Pressable
              onPress={() => (status === "listening" ? cancelListening() : setTyping(true))}
              className="mt-1 py-2"
            >
              <Text className="text-[18px] font-bold underline text-[#173F27]">
                {status === "listening" ? "Cancel" : "Type instead"}
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}