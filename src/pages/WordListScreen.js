import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, RefreshControl, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { listWords, deleteWord } from '../services/words';
import WordItem from '../components/WordItem';
import { useIsFocused } from '@react-navigation/native';

export default function WordListScreen({ navigation }) {
    const [items, setItems] = useState([]);
    const [q, setQ] = useState('');
    const [loading, setLoading] = useState(false);
    const isFocused = useIsFocused();

    const load = useCallback(async () => {
    setLoading(true);
    try { setItems(await listWords({ q })); }
    catch (e) { Alert.alert('Error', e.message); }
    finally { setLoading(false); }
    }, [q]);

    useEffect(() => { if (isFocused) load(); }, [isFocused, load]);

    return (
        <View style={{ flex:1, padding:16 }}>
        <TextInput
            placeholder="ค้นหา 汉字..."
            value={q} onChangeText={setQ} mode="outlined"
            right={<TextInput.Icon icon="magnify" onPress={load} />}
        />
        <Button mode="contained" style={{ marginTop:10 }}
                onPress={() => navigation.navigate('WordForm')}>+ เพิ่มคำศัพท์</Button>

        <FlatList
            data={items}
            keyExtractor={(it) => it.id}
            renderItem={({ item }) => (
            <WordItem
                item={item}
                onEdit={() => navigation.navigate('WordForm', { word: item })}
                onDelete={() =>
                Alert.alert('ลบคำนี้?', 'ยืนยันการลบ', [
                    { text:'ยกเลิก' },
                {    text:'ลบ', style:'destructive', onPress: async () => { await deleteWord(item.id); load(); } }
                ])
                }
            />
            )}
            refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
            ListEmptyComponent={<Text style={{ textAlign:'center', marginTop:24 }}>ยังไม่มีคำศัพท์</Text>}
            style={{ marginTop:10 }}
        />
        </View>
    );
}

