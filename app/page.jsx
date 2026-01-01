import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Find copies of your portraits</h1>
      <p>Portrait photographers can check where their subjects' images are reused without permission.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Subjects' consent applies to searching, too.</small></p>
    </main>
  );
}
