import React, { useState } from 'react';
import { ActivityIndicator, Alert, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { kk } from '../theme/kk';
import type { SupportedLocale } from '../i18n/locales';
import { translations } from '../i18n/translations';
import { submitReport, type ReportCategory } from '../services/reports';

type Props = { visible: boolean; locale: SupportedLocale; nickname: string; appVersion: string; onClose: () => void };
const categories: ReportCategory[] = ['crash', 'quiz', 'dati', 'punti', 'grafica', 'suggerimento', 'altro'];

export default function ReportProblemModal({ visible, locale, nickname, appVersion, onClose }: Props) {
  const t = translations[locale];
  const [category, setCategory] = useState<ReportCategory>('altro');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState<'success' | 'error'>('success');
  const close = () => { setFeedback(''); setDescription(''); setEmail(''); setCategory('altro'); onClose(); };
  const send = async () => {
    if (description.trim().length < 8 || sending) return;
    setSending(true);
    const result = await submitReport({ category, description, email, locale, appVersion, nickname });
    setSending(false);
    if (result === 'sent') { close(); setTimeout(() => Alert.alert(t.reportSentTitle, t.reportSent), 350); }
    else if (result === 'queued') { setFeedback(t.reportQueued); setFeedbackType('success'); }
    else if (result === 'limit') { setFeedback(t.reportLimit); setFeedbackType('error'); }
    else { setFeedback(t.reportNotConfigured); setFeedbackType('error'); }
  };
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={close}>
    <View style={s.overlay}><View style={s.sheet}><View style={s.handle} />
      <Text style={s.title}>{t.reportTitle}</Text><Text style={s.muted}>{t.reportDescription}</Text>
      {feedback ? <><Text style={[s.feedback, feedbackType === 'success' ? s.success : s.error]}>{feedback}</Text><Pressable onPress={close} style={s.send}><Text style={s.sendText}>{t.reportClose}</Text></Pressable></> : <>
        <Text style={s.label}>{t.reportCategory}</Text><View style={s.tags}>{categories.map(item => <Pressable key={item} onPress={() => setCategory(item)} style={[s.tag, category === item && s.tagActive]}><Text style={[s.tagText, category === item && s.tagTextActive]}>{t[`reportCat_${item}` as keyof typeof t]}</Text></Pressable>)}</View>
        <Text style={s.label}>{t.reportDetails}</Text><TextInput value={description} onChangeText={setDescription} multiline maxLength={3000} placeholder={t.reportDetailsPlaceholder} placeholderTextColor="#8A7B55" style={s.input} textAlignVertical="top" />
        <Text style={s.label}>{t.reportEmail}</Text><TextInput value={email} onChangeText={setEmail} maxLength={200} autoCapitalize="none" keyboardType="email-address" placeholder={t.reportEmailPlaceholder} placeholderTextColor="#8A7B55" style={s.email} />
        <Text style={s.note}>{t.reportPrivacyNote}</Text>
        <Pressable disabled={description.trim().length < 8 || sending} onPress={send} style={[s.send, (description.trim().length < 8 || sending) && s.disabled]}>{sending ? <ActivityIndicator color={kk.navy} /> : <Text style={s.sendText}>{t.reportSend}</Text>}</Pressable>
        <Pressable onPress={close} style={s.cancel}><Text style={s.muted}>{t.reportCancel}</Text></Pressable>
      </>}
    </View></View>
  </Modal>;
}
const s = StyleSheet.create({
 overlay:{flex:1,justifyContent:'flex-end',backgroundColor:'rgba(0,0,0,0.7)'},sheet:{backgroundColor:kk.creamA,borderTopLeftRadius:22,borderTopRightRadius:22,padding:22,paddingBottom:32,borderWidth:1,borderColor:'rgba(150,100,25,0.38)'},handle:{width:42,height:4,borderRadius:3,backgroundColor:'rgba(120,80,20,0.4)',alignSelf:'center',marginBottom:18},title:{color:kk.ink,fontSize:21,fontWeight:'900'},muted:{color:kk.inkSoft,fontSize:12,lineHeight:18,marginTop:7},label:{color:kk.inkAccent,fontSize:11,fontWeight:'900',marginTop:15,marginBottom:8},tags:{flexDirection:'row',flexWrap:'wrap',gap:7},tag:{borderWidth:1,borderColor:'rgba(150,100,25,0.38)',backgroundColor:'#FFF4D2',borderRadius:9,paddingHorizontal:10,paddingVertical:8},tagActive:{borderColor:kk.inkAccent,backgroundColor:'#F6D98A'},tagText:{color:kk.inkSoft,fontSize:11,fontWeight:'700'},tagTextActive:{color:kk.inkAccent},input:{minHeight:105,maxHeight:145,borderWidth:1,borderColor:'rgba(150,100,25,0.38)',borderRadius:11,backgroundColor:'#FFF4D2',color:kk.ink,padding:12,fontSize:13},email:{minHeight:44,borderWidth:1,borderColor:'rgba(150,100,25,0.38)',borderRadius:11,backgroundColor:'#FFF4D2',color:kk.ink,paddingHorizontal:12,fontSize:13},note:{color:kk.inkSoft,fontSize:10,lineHeight:15,marginTop:9},send:{minHeight:48,borderRadius:12,backgroundColor:kk.yellow,alignItems:'center',justifyContent:'center',marginTop:17},sendText:{color:kk.navyText,fontSize:13,fontWeight:'900'},disabled:{opacity:0.45},cancel:{alignItems:'center',padding:12},feedback:{fontSize:13,lineHeight:20,marginTop:20},success:{color:'#1F7A2E'},error:{color:'#B3261E'}
});
