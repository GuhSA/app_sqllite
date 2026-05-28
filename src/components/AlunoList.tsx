import React from 'react'
import {Text, StyleSheet, FlatList} from 'react-native'
import {AlunoItem} from '../components/AlunoItem'
import {Aluno} from '../types/Aluno'

type Props ={alunos: Aluno[]; onRemover: (id: number) => void}

export function AlunoList ({alunos,onRemover} : Props) {
    return(
    <FlatList
    data={alunos}
    keyExtractor={(item) => String(item.id)}
    renderItem={({item}) => (
        <AlunoItem 
        aluno={item} 
        onRemover={onRemover} />

    )} 

    ListEmptyComponent={
        <Text style={styles.vazio}>Nenhum aluno cadastrado</Text>
    }
    />
    )
}


const styles = StyleSheet.create({

    vazio: {
        textAlign: 'center',
        marginTop: 40,
        color: '#ff3300'
    },
});