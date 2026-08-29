"use client";

import { FormEvent, useEffect, useState } from "react";
import { createMecca, getMeccas, Mecca, MeccaInput } from "@/lib/api";

const initialForm: MeccaInput = {
  anime_title: "",
  episode: 1,
  scene_minutes: 0,
  scene_seconds: 0,
  name: "",
  description: "",
  address: "",
  prefecture: "",
  latitude: "",
  longitude: "",
  image_url: "",
};

export function MeccaExplorer() {
  const [meccas, setMeccas] = useState<Mecca[]>([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState<MeccaInput>(initialForm);

  async function loadMeccas(search = "") {
    setIsLoading(true);
    setError("");

    try {
      setMeccas(await getMeccas(search));
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "聖地情報を取得できませんでした。",
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    getMeccas()
      .then((loadedMeccas) => {
        if (!cancelled) setMeccas(loadedMeccas);
      })
      .catch((loadError: unknown) => {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "聖地情報を取得できませんでした。",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void loadMeccas(query);
  }

  function updateForm<K extends keyof MeccaInput>(key: K, value: MeccaInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    setNotice("");

    try {
      const created = await createMecca(form);
      setMeccas((current) => [created, ...current]);
      setForm(initialForm);
      setIsFormOpen(false);
      setNotice(`「${created.name}」を登録しました。`);
    } catch (createError) {
      setError(
        createError instanceof Error
          ? createError.message
          : "聖地を登録できませんでした。",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="explorer" id="explore">
      <div className="section-heading">
        <div>
          <p className="eyebrow">EXPLORE MECCA</p>
          <h2>聖地を探す</h2>
        </div>
        <button
          className="secondary-button"
          id="register"
          type="button"
          onClick={() => setIsFormOpen((current) => !current)}
        >
          {isFormOpen ? "登録フォームを閉じる" : "＋ 聖地を登録する"}
        </button>
      </div>

      <form className="search-form" onSubmit={handleSearch}>
        <label htmlFor="mecca-search">作品名または聖地名</label>
        <div>
          <input
            id="mecca-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="例：ゆるキャン、本栖湖"
          />
          <button type="submit">検索</button>
        </div>
      </form>

      {isFormOpen && (
        <form className="register-form" onSubmit={handleCreate}>
          <div className="form-title">
            <div>
              <p className="eyebrow">NEW MECCA</p>
              <h3>聖地の情報を登録</h3>
            </div>
            <p>まずは基本情報を登録します。画像アップロードと地図選択は次段階で追加予定です。</p>
          </div>

          <div className="form-grid">
            <FormField label="作品名" required>
              <input
                required
                value={form.anime_title}
                onChange={(event) => updateForm("anime_title", event.target.value)}
              />
            </FormField>
            <FormField label="聖地名" required>
              <input
                required
                value={form.name}
                onChange={(event) => updateForm("name", event.target.value)}
              />
            </FormField>
            <FormField label="話数" required>
              <input
                required
                min="1"
                type="number"
                value={form.episode}
                onChange={(event) => updateForm("episode", Number(event.target.value))}
              />
            </FormField>
            <div className="time-fields">
              <FormField label="シーン（分）" required>
                <input
                  required
                  min="0"
                  type="number"
                  value={form.scene_minutes}
                  onChange={(event) =>
                    updateForm("scene_minutes", Number(event.target.value))
                  }
                />
              </FormField>
              <FormField label="秒" required>
                <input
                  required
                  min="0"
                  max="59"
                  type="number"
                  value={form.scene_seconds}
                  onChange={(event) =>
                    updateForm("scene_seconds", Number(event.target.value))
                  }
                />
              </FormField>
            </div>
            <FormField label="都道府県" required>
              <input
                required
                value={form.prefecture}
                onChange={(event) => updateForm("prefecture", event.target.value)}
              />
            </FormField>
            <FormField label="住所" required>
              <input
                required
                value={form.address}
                onChange={(event) => updateForm("address", event.target.value)}
              />
            </FormField>
            <FormField label="緯度" required>
              <input
                required
                inputMode="decimal"
                placeholder="35.1234567"
                value={form.latitude}
                onChange={(event) => updateForm("latitude", event.target.value)}
              />
            </FormField>
            <FormField label="経度" required>
              <input
                required
                inputMode="decimal"
                placeholder="139.1234567"
                value={form.longitude}
                onChange={(event) => updateForm("longitude", event.target.value)}
              />
            </FormField>
            <FormField label="画像URL（任意）">
              <input
                type="url"
                value={form.image_url}
                onChange={(event) => updateForm("image_url", event.target.value)}
              />
            </FormField>
            <FormField label="現地の説明・感想" required wide>
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(event) => updateForm("description", event.target.value)}
              />
            </FormField>
          </div>

          <button className="submit-button" disabled={isSubmitting} type="submit">
            {isSubmitting ? "登録中…" : "この内容で登録する"}
          </button>
        </form>
      )}

      {notice && <p className="notice success-notice">{notice}</p>}
      {error && <p className="notice error-notice">{error}</p>}

      <div className="result-summary">
        <span>{isLoading ? "読み込み中…" : `${meccas.length}件の聖地`}</span>
        {query && !isLoading && <small>検索語：{query}</small>}
      </div>

      {!isLoading && !error && meccas.length === 0 && (
        <div className="empty-state">
          <strong>まだ聖地が見つかりません</strong>
          <p>検索語を変えるか、最初の聖地を登録してみましょう。</p>
        </div>
      )}

      <div className="mecca-grid">
        {meccas.map((mecca, index) => (
          <article className="mecca-card" key={mecca.id}>
            <div
              className="mecca-image"
              style={
                mecca.image_url
                  ? { backgroundImage: `url(${mecca.image_url})` }
                  : undefined
              }
              role={mecca.image_url ? "img" : undefined}
              aria-label={mecca.image_url ? `${mecca.name}の写真` : undefined}
            >
              {!mecca.image_url && <span>SCENE {String(index + 1).padStart(2, "0")}</span>}
              <small>{mecca.prefecture}</small>
            </div>
            <div className="mecca-body">
              <p>{mecca.anime_title}</p>
              <h3>{mecca.name}</h3>
              <div className="scene-meta">
                <span>第{mecca.episode}話</span>
                <span>{mecca.scene_time}</span>
              </div>
              <p className="description">{mecca.description}</p>
              <address>{mecca.address}</address>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FormField({
  label,
  required = false,
  wide = false,
  children,
}: {
  label: string;
  required?: boolean;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={wide ? "wide-field" : undefined}>
      <span>
        {label}
        {required && <b>必須</b>}
      </span>
      {children}
    </label>
  );
}
