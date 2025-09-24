import React, { useState } from 'react';
import { ScrollView, View, Image, Alert } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { createWord, updateWord } from '../services/words';
import { pickImage, uploadToSupabase } from '../services/upload';
import { supabase } from '../config/supabase';

export default function WordFormScreen({ route, navigation }) {
    const editing = route.params?.word;
    const [hanzi, setHanzi] = useState(editing?.hanzi || '');
    const [pinyin, setPinyin] = useState(editing?.pinyin || '');
    const [meaning, setMeaning] = useState(editing?.meaning_th || '');
    const [hsk, setHsk] = useState(editing?.hsk_level?.toString() || '');
    const [image, setImage] = useState(editing?.image_url || null); // URL หรือ local uri
    const [saving, setSaving] = useState(false);

    async function onPick() {
        try {
    const picked = await pickImage();       // { uri, base64, ext } หรือ null
    if (picked) setImage(picked);
        } catch (e) { Alert.alert('เลือกภาพไม่ได้', e.message); }
}

    async function onSave() {
        if (!hanzi.trim()) return Alert.alert('กรอก 汉字 ก่อนจ้า');
        setSaving(true);

        try {
        let image_url = editing?.image_url || null;
        if (image && typeof image !== 'string' && image.base64) {
            const { data: { user } } = await supabase.auth.getUser();
            image_url = await uploadToSupabase(image, user.id);
        } else if (typeof image === 'string') {
            image_url = image; // เดิมอยู่แล้ว
        }

        const payload = {
            hanzi: hanzi.trim(),
            pinyin: pinyin.trim(),
            meaning_th: meaning.trim(),
            hsk_level: hsk ? Number(hsk) : null,
            image_url: image_url || null,
        };

        if (editing) await updateWord(editing.id, payload);
        else await createWord(payload);

        navigation.goBack();
        } catch (e) {
        Alert.alert('บันทึกไม่ได้', e.message);
        } finally {
        setSaving(false);
        }
    }

    return (
        <ScrollView contentContainerStyle={{ padding:16, gap:12 }}>
        <TextInput label="汉字" mode="outlined" value={hanzi} onChangeText={setHanzi} />
        <TextInput label="pinyin" mode="outlined" value={pinyin} onChangeText={setPinyin} />
        <TextInput label="ความหมาย (ไทย)" mode="outlined" value={meaning} onChangeText={setMeaning} />
        <View style={{ flexDirection:'row', gap:12 }}>
            <TextInput style={{ flex:1 }} label="HSK (1-6)" mode="outlined"
                    value={hsk} onChangeText={setHsk} keyboardType="numeric" />
        </View>

        { image ? (
            <Image
                source={{ uri: typeof image === 'string' ? image : image.uri }}
                style={{ width:'100%', height:180, borderRadius:8 }}
        />
                ) : null
        }
        <Button mode="outlined" onPress={onPick}>เลือกรูปคำศัพท์</Button>

        <Button mode="contained" loading={saving} onPress={onSave}>
            {editing ? 'บันทึกการแก้ไข' : 'เพิ่มคำศัพท์'}
        </Button>
        </ScrollView>
    );
}


