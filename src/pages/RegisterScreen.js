import React, { useState } from 'react';
import { View, Alert } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { useAuth } from '../AuthContext';

export default function RegisterScreen({ navigation }) {
    const { signUp } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onRegister = async () => {
        const { error } = await signUp(email.trim(), password);
        if (error) Alert.alert('Register failed', error.message);
        else {
        Alert.alert('สำเร็จ', 'ลงทะเบียนแล้ว ล็อกอินได้เลย');
        navigation.goBack();
    }
    };

    return (
    <View style={{ flex:1, padding:16, justifyContent:'center', gap:12 }}>
        <TextInput label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" mode="outlined" />
        <TextInput label="Password" value={password} onChangeText={setPassword} mode="outlined" secureTextEntry />
        <Button mode="contained" onPress={onRegister}>สมัครสมาชิก</Button>
    </View>
    );
}
