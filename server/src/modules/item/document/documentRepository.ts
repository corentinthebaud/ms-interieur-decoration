import databaseClient, {
  type Result,
  type Rows,
} from "../../../../database/client";

type DocumentData = {
  file_path: string;
  original_name?: string | null;
  mime_type?: string | null;
  file_size?: number | null;
  project_id: number;
};

class DocumentRepository {
  async create(body: DocumentData) {
    const [document] = await databaseClient.query<Result>(
      `INSERT INTO document (
        file_path,
        original_name,
        mime_type,
        file_size,
        project_id
      ) VALUES (?, ?, ?, ?, ?)`,
      [
        body.file_path,
        body.original_name ?? null,
        body.mime_type ?? null,
        body.file_size ?? null,
        body.project_id,
      ],
    );

    return document.insertId;
  }

  async createMany(files: DocumentData[]) {
    const insertedIds: number[] = [];

    for (const file of files) {
      const id = await this.create(file);
      insertedIds.push(id);
    }

    return insertedIds;
  }

  async readByProjectId(projectId: number) {
    const [rows] = await databaseClient.query<Rows>(
      `SELECT id, file_path, original_name, mime_type, file_size, uploaded_at, project_id
       FROM document
       WHERE project_id = ?`,
      [projectId],
    );

    return rows;
  }

  async delete(id: number) {
    const [result] = await databaseClient.query<Result>(
      `DELETE FROM document WHERE id = ?`,
      [id],
    );

    return result.affectedRows;
  }
}

export default new DocumentRepository();