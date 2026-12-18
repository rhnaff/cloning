
"use client";
import { useRef, useState } from "react";

const chapters = [
  {
    photo: "/photos/1.jpeg",
    title: "it started with a random match",
    app: "anon chat",
    text: [
      "awalnya aku cuma iseng buka anon chat. honestly, ga ada ekspektasi bakal kenal siapa siapa, apalagi sampai jadi cerita sepanjang ini.",
      "terus baru mulai match, and there you were. random banget, but somehow that one little coincidence turned into something im glad happened.",
    ],
  },
  {
    photo: "/photos/2.jpeg",
    title: "the conversation just flowed",
    app: "anon chat",
    text: [
      "dari awal ngobrol rasanya gampang aja. ga perlu mikir keras buat cari topik, ga harus pura pura jadi orang lain. we just clicked, naturally.",
      "Sejak itu, obrolan kita makin ke mana mana. Mulai dari cerita sehari-hari sampai mimpi random yang gatau kenapa harus ada aku di dalamnya juga WKWKWKW.",
    ],
  },
  {
    photo: "/photos/3.jpeg",
    title: "one app to another",
    chain: ["mut id", "tiktok", "instagram", "whatsapp"],
    text: [
      "setelah itu kita pindah pindah tempat ngobrol. dari mutual ID, lanjut TikTok, ig dan sampe ke wa. somehow, selalu ada aja alasan buat lanjut cerita.",
      "its funny how a simple conversation can slowly become part of your everyday routine. ga direncanain, but I like how it happened.",
      "and back then, I often forgot to light the fire, but you always reminded me ehehhee.",
    ],
  },
  {
    photo: "/photos/4.jpeg",
    title: "wait, it’s been 8 months?",
    big: "8 months",
    text: [
      "kalo dipikir pikir, awalnya aku ga pernah nyangka kita bakal keep in touch selama ini. kukira bakal jadi salah satu kenalan random yang eventually lost contact.",
      "but look at us now, udah sekitar delapan bulan. waktu ternyata jalan cepat banget kalau obrolannya selalu punya cerita baru.",
    ],
  },
  {
    photo: "/photos/5.jpeg",
    title: "somewhere along the way...",
    text: [
      "jujur, lama lama aku sadar kalau aku mulai suka sama kamu. bukan cuma karena kita punya banyak kesamaan, tapi juga karena hal-hal kecil yang mungkin kelihatannya biasa buat kamu.",
      "aku notice cara kamu mau nurunin ego dan minta maaf kalau memang salah. that means a lot, karena ga semua orang bisa melakukan itu dengan tulus.",
      "aku tau kadang kamu bisa ngeselin, keras kepala, atau bikin aku ikut pusing. but thats part of you, too. aku ga mau bikin kamu terdengar sempurna:) aku cuma mau bilang kalau aku menghargai kamu, including the little things that make you, you.",
    ],
  },
];

function Photo({ src, label }) {
  const [ok, setOk] = useState(true);

  return (
    <div className="photo">
      {ok ? (
        <img src={src} alt={label} onError={() => setOk(false)} />
      ) : (
        <div className="ph">
          <span>your photo goes here</span>
          <code>public{src}</code>
        </div>
      )}
    </div>
  );
}

function Gate({ onPass }) {
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [shake, setShake] = useState(false);

  const submit = () => {
    if (name.trim().toLowerCase() === "cece") {
      onPass();
    } else {
      setErr(
        name.trim()
          ? "Hmm, this little page is made for Cece only ♡"
          : "Nama kamu belum diisi nih."
      );
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  };

  return (
    <main className="gate">
      <div className={`gate-card ${shake ? "shake" : ""}`}>
        <span className="eyebrow">a tiny page, just for you</span>
        <p className="hand">before you come in...</p>
        <h1>who’s there?</h1>

        <p className="gate-copy">
          ada sedikit cerita yang pengin aku tunjukin. But first, let me know
          its you.
        </p>

        <input
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErr("");
          }}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="your name here"
          aria-label="nama"
          autoFocus
        />

        {err && (
          <p className="err" role="alert">
            {err}
          </p>
        )}

        <button onClick={submit}>
          let me in <span>♡</span>
        </button>

        <p className="tiny-note">
          made with a little thought and a lot of memories
        </p>
      </div>
    </main>
  );
}

export default function Page() {
  const [passed, setPassed] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const audioRef = useRef(null);

  const enterStory = () => {
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setMusicError(false))
        .catch(() => setMusicError(true));
    }

    setPassed(true);
  };

  return (
    <>
      {/* Audio diletakkan di luar kondisi passed agar ref tersedia */}
      <audio
        ref={audioRef}
        src="/drop-dead.mp3"
        preload="auto"
        loop
      />

      {!passed ? (
        <Gate onPass={enterStory} />
      ) : (
        <main className="story">
          <header className="hero">
            <span className="eyebrow">a little story about us ✳</span>
            <p className="hand">hi, cece ♡</p>

            <h1>
              some moments,
              <br />
              <em>somehow us.</em>
            </h1>

            <p className="sub">
              ga ada cerita yang benar benar direncanakan dari awal. this is
              just a little timeline of how a random hello turned into eight
              months of knowing each other. scroll slowly, okay?
            </p>

            {musicError && (
              <p className="music-note">
                Music belum bisa diputar. Pastikan file{" "}
                <code>public/drop-dead.mp3</code> sudah ditambahkan.
              </p>
            )}

            <span className="scroll-note">KEEP SCROLLING ↓</span>
          </header>

          {chapters.map((c, i) => (
            <section key={i} className={`chap ${i % 2 ? "flip" : ""}`}>
              <Photo src={c.photo} label={c.title} />

              <div className="body">
                <span className="chapter-no">
                  0{i + 1} / THE LITTLE THINGS
                </span>

                {c.app && <span className="tag">{c.app}</span>}

                <h2>{c.title}</h2>

                {c.big && <p className="big">{c.big}</p>}

                {c.chain && (
                  <ul className="chain">
                    {c.chain.map((n, k) => (
                      <li key={k}>{n}</li>
                    ))}
                  </ul>
                )}

                {c.text.map((t, k) => (
                  <p key={k} className="bubble">
                    {t}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <footer className="end">
            <p className="hand small">
              and somewhere along the way...
            </p>

            <span className="eyebrow">
              A FEW THINGS I WANT YOU TO KNOW
            </span>

            <p className="bubble">
              lama lama aku sadar kalau aku mulai fall in love wht u bb,
              bukan cuma karena kita nyambung, tapi juga karena hal hal
              kecil tentang kamu yang bikin aku nyaman, aku suka banget
              setiap kamu minta tolong ke aku, apa pun itu maybe it sounds
              simple, but it makes me feel needed, and I like knowing that
              I can be someone you count on rasanya senang bisa ada buat
              kamu, even in little ways.
            </p>

            <p className="sign">
              from your slightly annoying friend
            </p>

            <p className="closing">
              lowkey glad we found each other. here's to more random
              moments and little memories with you.
            </p>
          </footer>
        </main>
      )}
    </>
  );
}
