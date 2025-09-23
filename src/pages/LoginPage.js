import React, { useState } from 'react';
import { View, Alert, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { useAuth } from '../AuthContext';

export default function LoginPage({ navigation }) {
    const { signIn } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const onLogin = async () => {
        setLoading(true);
        const { error } = await signIn(email.trim(), password);
        setLoading(false);
        if (error) Alert.alert('Login failed', error.message);
    };

    return (
        <View style={{ flex:1, padding:16, justifyContent:'center', gap:12 }}>
        <Text variant="titleLarge" style={{ textAlign:'center' }}>Chinese Vocab Notebook</Text>
        <TextInput label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" mode="outlined" />
        <TextInput label="Password" value={password} onChangeText={setPassword} mode="outlined" secureTextEntry />
        <Button mode="contained" loading={loading} onPress={onLogin}>Login</Button>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={{ textAlign:'center', marginTop:8 }}>ยังไม่มีบัญชี? สมัครสมาชิก</Text>
        </TouchableOpacity>
        </View>
    );
}


