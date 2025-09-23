import React, { useState } from 'react';
import { ScrollView, Alert, View } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { createWord, updateWord } from '../services/words';

export default function WordFormScreen({ route, navigation }) {
    const editing = route.params?.word;
    const [hanzi, setHanzi] = useState(editing?.hanzi || '');
    const [pinyin, setPinyin] = useState(editing?.pinyin || '');
    const [meaning, setMeaning] = useState(editing?.meaning_th || '');
    const [hsk, setHsk] = useState(editing?.hsk_level?.toString() || '');
    const [saving, setSaving] = useState(false);

    const onSave = async () => {
        if (!hanzi.trim()) return Alert.alert('กรอก 汉字 ก่อนจ้า');
        setSaving(true);
        const payload = {
        hanzi: hanzi.trim(),
        pinyin: pinyin.trim(),
        meaning_th: meaning.trim(),
        hsk_level: hsk ? Number(hsk) : null
        };
        try {
        editing ? await updateWord(editing.id, payload) : await createWord(payload);
        navigation.goBack();
        } catch (e) { Alert.alert('Error', e.message); }
        finally { setSaving(false); }
    };

    return (
        <ScrollView contentContainerStyle={{ padding:16, gap:12 }}>
        <TextInput label="汉字" mode="outlined" value={hanzi} onChangeText={setHanzi} />
        <TextInput label="pinyin" mode="outlined" value={pinyin} onChangeText={setPinyin} />
        <TextInput label="ความหมาย (ไทย)" mode="outlined" value={meaning} onChangeText={setMeaning} />
        <View style={{ flexDirection:'row', gap:12 }}>
            <TextInput style={{ flex:1 }} label="HSK (1-6)" mode="outlined"
                    value={hsk} onChangeText={setHsk} keyboardType="numeric" />
        </View>
        <Button mode="contained" loading={saving} onPress={onSave}>
            {editing ? 'บันทึกการแก้ไข' : 'เพิ่มคำศัพท์'}
        </Button>
        </ScrollView>
    );
}


