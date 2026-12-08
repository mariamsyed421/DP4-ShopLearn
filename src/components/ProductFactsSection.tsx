import { Ionicons } from "@expo/vector-icons";
import { ReactNode, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { ProductFacts } from "../data/facts";

// one dropdown, tap the row to open or close it
function Dropdown({ title, icon, children }: { title: string; icon: keyof typeof Ionicons.glyphMap; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <View className="mt-3 bg-[#DCEFD8] border-2 border-[#97CB91] rounded-2xl overflow-hidden">
      <Pressable
        onPress={() => setOpen(!open)}
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityState={{ expanded: open }}
        className="flex-row items-center min-h-[60px] px-4"
      >
        <Ionicons name={icon} size={26} color="#173F27" />
        <Text className="flex-1 text-[20px] font-bold text-[#173F27] ml-3">{title}</Text>
        <Ionicons name={open ? "chevron-up" : "chevron-down"} size={28} color="#173F27" />
      </Pressable>

      {open && <View className="bg-white px-4 py-4 border-t-2 border-[#97CB91]">{children}</View>}
    </View>
  );
}

// shows the dropdowns this product has (nothing if it has no facts)
export default function ProductFactsSection({ facts }: { facts?: ProductFacts }) {
  if (!facts) return null;

  return (
    <View className="mt-6">
      {/* Nutrition Facts for food, Supplement Facts for vitamins */}
      {facts.nutrition && (
        <Dropdown title={facts.nutrition.heading} icon="nutrition-outline">
          <Text className="text-[18px] font-semibold text-[#173F27]">{facts.nutrition.serving}</Text>
          <View className="mt-2">
            {facts.nutrition.rows.map((row) => (
              <View
                key={row.label}
                className="flex-row justify-between items-center py-3 border-t border-[#DCEFD8]"
              >
                <Text className="flex-1 text-[18px] text-[#173F27]">{row.label}</Text>
                <Text className="text-[18px] font-bold text-[#173F27] ml-3">{row.value}</Text>
              </View>
            ))}
          </View>
        </Dropdown>
      )}

      {/* Allergens */}
      {facts.allergens && (
        <Dropdown title="Allergens" icon="alert-circle-outline">
          {facts.allergens.contains.length > 0 && (
            <Text className="text-[20px] text-[#173F27] mb-2">Contains: {facts.allergens.contains.join(", ")}</Text>
          )}
          {facts.allergens.note && <Text className="text-[18px] text-[#173F27]">{facts.allergens.note}</Text>}
        </Dropdown>
      )}

      {/* Drug Facts for medicine */}
      {facts.drugFacts && (
        <Dropdown title="Drug Facts" icon="medkit-outline">
          {facts.drugFacts.map((section) => (
            <View key={section.heading} className="mb-3">
              <Text className="text-[18px] font-bold text-[#173F27]">{section.heading}</Text>
              <Text className="text-[18px] text-[#173F27] mt-1">{section.text}</Text>
            </View>
          ))}
        </Dropdown>
      )}
    </View>
  );
}
