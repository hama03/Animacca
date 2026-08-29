export type Mecca = {
  id: number;
  anime_title: string;
  episode: number;
  scene_minutes: number;
  scene_seconds: number;
  scene_time: string;
  name: string;
  description: string;
  address: string;
  prefecture: string;
  latitude: string;
  longitude: string;
  image_url: string | null;
  created_at: string;
  updated_at: string;
};

export type MeccaInput = Omit<
  Mecca,
  "id" | "scene_time" | "created_at" | "updated_at" | "image_url"
> & {
  image_url?: string;
};

export type ApiError = {
  errors?: string[];
  error?: string;
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001";

export async function getMeccas(query = ""): Promise<Mecca[]> {
  const search = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
  const response = await fetch(`${API_BASE_URL}/meccas${search}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("聖地情報を取得できませんでした。");
  }

  const data = (await response.json()) as { meccas: Mecca[] };
  return data.meccas;
}

export async function createMecca(input: MeccaInput): Promise<Mecca> {
  const response = await fetch(`${API_BASE_URL}/meccas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mecca: input }),
  });

  const data = (await response.json()) as { mecca?: Mecca } & ApiError;

  if (!response.ok || !data.mecca) {
    throw new Error(
      data.errors?.join(" / ") ?? data.error ?? "聖地を登録できませんでした。",
    );
  }

  return data.mecca;
}
