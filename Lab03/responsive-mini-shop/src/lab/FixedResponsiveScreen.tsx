// โค้ดข้อ 1.1 ที่แก้แล้ว
import { FlatList, KeyboardAvoidingView, Platform, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function FixedResponsiveScreen({ products }: { products: { id: string; name: string }[] }) {
  const { width, height } = useWindowDimensions(); // แก้จุดที่ 1: ค่าเปลี่ยนตามการหมุนจอ
  // ข้อ 1.2: ดูด้านสั้นด้วย มือถือแนวนอนกว้างเกิน 768 แต่สูงแค่ราว 400 จึงไม่ควรได้ layout แท็บเล็ต
  const isTablet = width >= 768 && Math.min(width, height) >= 600;
  const numColumns = isTablet ? 3 : 2;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <View style={{ flexDirection: isTablet ? 'row' : 'column', flex: 1 }}>
            {/* แนวตั้งให้ฟอร์มสูงเท่าเนื้อหา ไม่กินพื้นที่ 1 ใน 3 ของจอ */}
            <View style={{ flex: isTablet ? 1 : undefined, padding: 16 }}>
              <Text>{isTablet ? 'Manage your store & orders' : 'Hi!'}</Text>
              <TextInput
                accessibilityLabel="Email"
                placeholder="Email"
                style={{ width: '100%', maxWidth: 400, backgroundColor: '#fff', borderWidth: 1, borderColor: '#767676', padding: 12 }}
              />
            </View>
            <View style={{ flex: isTablet ? 2 : 1 }}>
              <FlatList
                key={numColumns}
                data={products}
                numColumns={numColumns}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <View style={{ width: `${100 / numColumns}%`, padding: 8 }}>
                    <Text>{item.name}</Text>
                  </View>
                )}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
