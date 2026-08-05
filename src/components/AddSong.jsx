import React, { useState } from "react";
import { useAction, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function UploadSong() {
  const [title, setTitle] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [busy, setBusy] = useState(false);

  const generateUploadUrls = useAction(api.songs.generateUploadUrls);
  const createSong = useMutation(api.songs.createSong);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!audioFile) return alert("Please choose an audio file");
    setBusy(true);

    try {
      // 1) Ask backend for signed upload URLs
      const { audioUploadUrl, imageUploadUrl } = await generateUploadUrls({
        wantImage: Boolean(imageFile),
      });

      // 2) Upload audio
      const audioRes = await fetch(audioUploadUrl, {
        method: "POST",
        headers: { "Content-Type": audioFile.type },
        body: audioFile,
      });
      const { storageId: audioStorageId } = await audioRes.json();

      // 3) Upload image (optional)
      let imageStorageId;
      if (imageFile && imageUploadUrl) {
        const imgRes = await fetch(imageUploadUrl, {
          method: "POST",
          headers: { "Content-Type": imageFile.type },
          body: imageFile,
        });
        const json = await imgRes.json();
        imageStorageId = json.storageId;
      }

      // 4) Save DB record
      await createSong({
        title: title || audioFile.name,
        artist: artist || "Unknown Artist",
        audioStorageId,
        imageStorageId,
        duration: duration ? Number(duration) : undefined,
        createdBy: "local-user", // replace with auth later
      });

      setTitle("");
      setArtist("");
      setAudioFile(null);
      setImageFile(null);
      setDuration(undefined);
      alert("Uploaded!");
    } catch (e) {
      console.error(e);
      alert("Upload failed: " + e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="uploader">
      <h3>Upload Song</h3>
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>
        Artist
        <input value={artist} onChange={(e) => setArtist(e.target.value)} />
      </label>
      <label>
        Audio File
        <input type="file" accept="audio/*" onChange={(e) => setAudioFile(e.target.files?.[0] || null)} />
      </label>
      <label>
        Cover Image (optional)
        <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
      </label>
      <label>
        Duration (seconds, optional)
        <input type="number" min="0" step="1" value={duration ?? ""} onChange={(e) => setDuration(e.target.value)} />
      </label>
      <button disabled={busy}>{busy ? "Uploading..." : "Upload"}</button>
    </form>
  );
}