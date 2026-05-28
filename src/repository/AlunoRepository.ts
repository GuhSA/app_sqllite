import { SQLiteDatabase } from "expo-sqlite";
import { Aluno } from "../types/Aluno";

export async function listarAlunos(db: SQLiteDatabase) : Promise<Aluno[]> {
    return db.getAllAsync<Aluno>('SELECT * FROM ALUNOS;');
}

export async function adicionarAlunoDB(
    db : SQLiteDatabase,
    nome: string,
    email: string,
): Promise<void> {
    await db.runAsync(
        'INSERT INTO ALUNOS (nome,email) VALUES (?,?);',
        [nome, email],
    );
}

export async function removerAlunoDB(db: SQLiteDatabase, id: number): Promise<void> {
    await db.runAsync('DELETE FROM ALUNOS WHERE id = ?;', [id]);
}
