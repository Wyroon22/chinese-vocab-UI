import React from 'react';
import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useAuth } from '../AuthContext';

export default function HomeScreen({ navigation }) {
    const { signOut, user } = useAuth();
    return (
        <View style={{ flex:1, padding:16, justifyContent:'center', gap:12 }}>
            <Text variant="titleLarge" style={{ textAlign:'center' }}>
                สวัสดี {user?.email}
        </Text>
        <Button mode="contained" onPress={() => navigation.navigate('Words')}>
            จัดการคำศัพท์ (CRUD)
        </Button>
        <Button onPress={signOut}>ออกจากระบบ</Button>
    </View>
    );
}
