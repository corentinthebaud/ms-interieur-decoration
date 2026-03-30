import databaseClient, { type Result } from "../../../../database/client";

type ProjectData = {
  property_type?: string | null;
  status?: string | null;
  location?: string | null;
  inhabitants?: number | null;
  room?: string | null;
  surface?: number | null;
  constraints?: string[] | null;
  modifications?: string[] | null;
  likes?: string | null;
  dislikes?: string | null;
  ambiance?: string | null;
  keep_furniture?: string | null;
  additional_info?: string | null;
  budget?: string | null;
  social_media_permission?: boolean | null;
  rgpd_consent: boolean;
  contact_id: number;
};

class ProjectRepository {
  async create(body: ProjectData) {
    const [project] = await databaseClient.query<Result>(
      `INSERT INTO project (
        property_type,
        status,
        location,
        inhabitants,
        room,
        surface,
        constraints,
        modifications,
        likes,
        dislikes,
        ambiance,
        keep_furniture,
        additional_info,
        budget,
        social_media_permission,
        rgpd_consent,
        contact_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        body.property_type ?? null,
        body.status ?? null,
        body.location ?? null,
        body.inhabitants ?? null,
        body.room ?? null,
        body.surface ?? null,
        JSON.stringify(body.constraints ?? []),
        JSON.stringify(body.modifications ?? []),
        body.likes ?? null,
        body.dislikes ?? null,
        body.ambiance ?? null,
        body.keep_furniture ?? null,
        body.additional_info ?? null,
        body.budget ?? null,
        body.social_media_permission ?? false,
        body.rgpd_consent,
        body.contact_id,
      ],
    );

    return project.insertId;
  }
}

export default new ProjectRepository();