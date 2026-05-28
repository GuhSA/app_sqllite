import React from 'react'
import { View, TextInput, TouchableOpacity, Text, StyleSheet} from 'react-native'

type Props = {
    nome: string
    email: string
    onChangeNome: (v: string) => void
    onChangeEmail: (v: string) => void
    onSubmit: () => void

}

export function AlunoForm({nome,email,onChangeNome,onChangeEmail,onSubmit}: Props) {
return ( <View>
        <TextInput style={styles.input} placeholder='Nome' value={nome}onChangeText={onChangeNome}/>
        <TextInput style={styles.input} placeholder='Email' value={email}onChangeText={onChangeEmail}
        keyboardType='email-address'autoCapitalize='none'/>
        <TouchableOpacity style={styles.botao} onPress={onSubmit}>
            <Text style={styles.botaoTexto}>Adicionar</Text>
            </TouchableOpacity>


</View>

)

}

const styles = StyleSheet.create ({
    input:{
        borderBlockColor: '#ff0000',
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        fontSize: 16
    },
    botao:{
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#838383'
    },
    botaoTexto:{
        color: '#ff0000',
        fontSize: 16,
        fontWeight: '700'
    }
})