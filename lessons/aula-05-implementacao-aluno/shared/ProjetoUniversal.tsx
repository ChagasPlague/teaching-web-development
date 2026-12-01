import React,{useState} from 'react';
import {Pressable,StyleSheet,Text,TextInput,View} from 'react-native';
import {MINIMO_CARACTERES,MAXIMO_CARACTERES,novoEstado,editar,registrar} from './regra.mjs';

export const TITULO_APLICACAO='Memórias do IFMA';
export const DICA_CAMPO='Ex.: Biblioteca escolar';
export const TEXTO_BOTAO='Salvar registro de memória';
export const COR_BOTAO='#1f4f83';

export default function ProjetoUniversal(){
  const [estado,setEstado]=useState(novoEstado);
  const orientacao=`Digite de ${MINIMO_CARACTERES} a ${MAXIMO_CARACTERES} caracteres. Espaços nas extremidades não contam.`;
  return <View style={s.painel} testID="app-universal">
    <Text style={s.titulo}>{TITULO_APLICACAO}</Text>
    <Text style={s.texto}>Registro didático de lembranças do campus.</Text>
    <Text style={s.rotulo}>Título da memória</Text>
    <TextInput testID="campo-titulo" accessibilityLabel="Título da memória" accessibilityHint={orientacao} placeholder={DICA_CAMPO}
      value={estado.titulo} onChangeText={v=>setEstado(atual=>editar(atual,v))} style={s.entrada}/>
    <Text style={s.texto} testID="ajuda-titulo">{orientacao}</Text>
    <Text style={s.texto} testID="contador-caracteres">Caracteres considerados: {estado.titulo.trim().length}</Text>
    {!!estado.erro&&<Text style={s.erro} accessibilityRole="alert" testID="erro-titulo">{estado.erro}</Text>}
    <Pressable testID="botao-registrar" accessibilityRole="button" accessibilityLabel={TEXTO_BOTAO} onPress={()=>setEstado(registrar)} style={({pressed})=>[s.botao,pressed&&{opacity:0.8}]}><Text style={s.botaoTexto}>{TEXTO_BOTAO}</Text></Pressable>
    {!!estado.sucesso&&<Text style={s.sucesso} accessibilityRole="alert" testID="mensagem-sucesso">{estado.sucesso}</Text>}
    <View style={s.resumo}><Text style={s.rotulo}>Registros nesta sessão</Text><Text style={s.titulo} testID="contador">{estado.total}</Text><Text style={s.rotulo}>Última memória</Text><Text style={s.texto} testID="ultima-memoria">{estado.ultima||'Nenhuma memória registrada'}</Text></View>
    <Text style={s.texto}>Dados locais e temporários; sem envio externo.</Text>
  </View>;
}
const s=StyleSheet.create({
  painel:{backgroundColor:'#FFFFFF',padding:20,borderRadius:14,gap:10},
  titulo:{color:'#173450',fontWeight:'800',fontSize:25},
  texto:{color:'#334155',fontSize:15,lineHeight:22},
  rotulo:{color:'#173450',fontWeight:'700',fontSize:15},
  entrada:{borderWidth:1,borderColor:'#64748B',borderRadius:8,minHeight:48,padding:12,color:'#0F172A'},
  botao:{backgroundColor:COR_BOTAO,minHeight:48,padding:12,borderRadius:8,alignItems:'center',justifyContent:'center'},
  botaoTexto:{color:'#FFFFFF',fontWeight:'700'},
  erro:{color:'#991B1B',fontWeight:'700'},sucesso:{color:'#166534',fontWeight:'700'},
  resumo:{backgroundColor:'#EAF1F7',padding:15,borderRadius:10,gap:6}
});
