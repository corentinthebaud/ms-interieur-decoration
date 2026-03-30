import databaseClient, {
  type Result,
  type Rows,
} from "../../../../database/client";

type ContactData = {
  firstname: string;
  lastname: string;
  email: string;
  phone_number?: string | null;
};

class ContactRepository {
  async create(contact: ContactData) {
    const [result] = await databaseClient.query<Result>(
      `INSERT INTO contact (firstname, lastname, email, phone_number)
       VALUES (?, ?, ?, ?)`,
      [
        contact.firstname,
        contact.lastname,
        contact.email,
        contact.phone_number ?? null,
      ],
    );

    return result.insertId;
  }

  async findRecentByEmail(email: string) {
    const [rows] = await databaseClient.query<Rows>(
      `SELECT id, firstname, lastname, email, phone_number, created_at
       FROM contact
       WHERE email = ?
         AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
       LIMIT 1`,
      [email],
    );

    return rows[0] ?? null;
  }

  async findByEmail(email: string) {
    const [rows] = await databaseClient.query<Rows>(
      `SELECT id, firstname, lastname, email, phone_number, created_at
       FROM contact
       WHERE email = ?
       LIMIT 1`,
      [email],
    );

    return rows[0] ?? null;
  }
}

export default new ContactRepository();