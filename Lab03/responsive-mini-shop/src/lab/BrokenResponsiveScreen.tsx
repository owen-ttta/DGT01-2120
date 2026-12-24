// โค้ดต้นฉบับจากใบงาน Lab 3 ข้อ 1.1 (มีบั๊กโดยตั้งใจ ใช้สำหรับจับภาพอาการเท่านั้น)
import React from 'react';
import { Dimensions, View, Text, TextInput, FlatList, KeyboardAvoidingView } from 'react-native';

const { width: INITIAL_WIDTH } = Dimensions.get('window');

export default function BrokenResponsiveScreen({ products }: { products: { id: string; name: string }[] }) {
  const isTablet = INITIAL_WIDTH >= 768;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }}>
      <View style={{ flexDirection: isTablet ? 'row' : 'column', flex: 1 }}>
        <View style={{ flex: 1, padding: 16 }}>
          <Text>{isTablet ? 'Manage your store & orders' : 'Hi!'}</Text>
          <TextInput
            placeholder="Email"
            style={{ width: '100%', backgroundColor: '#fff', padding: 12 }}
          />
        </View>

        <View style={{ flex: 2 }}>
          <FlatList
            data={products}
            numColumns={isTablet ? 3 : 2}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={{ flex: 1, margin: 8 }}>
                <Text>{item.name}</Text>
              </View>
            )}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
