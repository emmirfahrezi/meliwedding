"use client";

import { useState, useEffect, Suspense, useRef } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { supabase, isSupabaseConfigured } from "../utils/supabase";
import { WEDDING_DATA } from "../utils/weddingData";

// Import UI Components
import BackgroundVideo from "../components/ui/BackgroundVideo";
import Curtain from "../components/ui/Curtain";
import Cover from "../components/ui/Cover";
import LightboxModal from "../components/ui/LightboxModal";

// Import Sections
import IntroQuote from "../components/sections/IntroQuote";
import GroomBride from "../components/sections/GroomBride";
import CountDate from "../components/sections/CountDate";
import EventDetails from "../components/sections/EventDetails";
import LoveStory from "../components/sections/LoveStory";
import Gallery, { GALLERY_IMAGES } from "../components/sections/Gallery";
import RsvpForm from "../components/sections/RsvpForm";
import WeddingGift from "../components/sections/WeddingGift";
import BestWishes, { WishItem } from "../components/sections/BestWishes";
import Footer from "../components/sections/Footer";

const DEMO_WISHES: WishItem[] = [
  {
    id: "demo-1",
    name: "Nadia Putri",
    relation: "Sahabat",
    message:
      "Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah dan selalu dipenuhi kebahagiaan.",
    time: "Baru saja",
  },
  {
    id: "demo-2",
    name: "Raka Pratama",
    relation: "Rekan Kerja",
    message:
      "Barakallahu lakuma wa baraka 'alaikuma. Semoga lancar sampai hari H dan langgeng sampai akhir hayat.",
    time: "Kemarin",
  },
];

function WeddingContent() {
  const searchParams = useSearchParams();
  const [guestName, setGuestName] = useState("Nama Tamu");

  // Opening Stage Machine: 'cover' | 'sliding-up' | 'curtain-opening' | 'opened'
  const [stage, setStage] = useState<
    "cover" | "sliding-up" | "curtain-opening" | "opened"
  >("cover");
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // RSVP Form State
  const [rsvpForm, setRsvpForm] = useState({
    name: "",
    guests: "1",
    address: "",
    attending: "Yes",
  });
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [rsvpError, setRsvpError] = useState("");
  const [wishError, setWishError] = useState("");

  // Copy & Gift Accordion Helper
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeGift, setActiveGift] = useState<string | null>(null);
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Wishes State & Pagination
  const [newWishName, setNewWishName] = useState("");
  const [newWishRelation, setNewWishRelation] = useState("Sahabat");
  const [newWishMessage, setNewWishMessage] = useState("");
  const [wishSuccess, setWishSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const [wishesList, setWishesList] = useState<WishItem[]>(
    isSupabaseConfigured ? [] : DEMO_WISHES
  );

  // Guest Personalization via ?id=<uuid-or-slug>
  useEffect(() => {
    const id = searchParams.get("id");
    if (!id) return;

    if (!isSupabaseConfigured) {
      const formatted = decodeURIComponent(id).replace(/-/g, " ");
      setGuestName(formatted);
      setRsvpForm((prev) => ({ ...prev, name: formatted }));
      setNewWishName(formatted);
      return;
    }

    const isUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
    const query = isUuid
      ? supabase.from("guests").select("name").eq("id", id)
      : supabase.from("guests").select("name").eq("slug", id);

    query.maybeSingle().then(({ data }) => {
      if (data?.name) {
        setGuestName(data.name);
        setRsvpForm((prev) => ({ ...prev, name: data.name }));
        setNewWishName(data.name);
      }
    });
  }, [searchParams]);

  // Fetch Wishes on mount
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const fetchWishes = async () => {
      const { data, error } = await supabase
        .from("wishes")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        const formattedData: WishItem[] = data.map((w) => ({
          id: w.id,
          name: w.name,
          relation: w.relation,
          message: w.message,
          time: new Date(w.created_at).toLocaleDateString("id-ID"),
        }));
        setWishesList(formattedData);
      }
    };
    fetchWishes();
  }, []);

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpForm.name.trim()) return;

    if (!isSupabaseConfigured) {
      setRsvpSubmitted(true);
      setRsvpError("");
      return;
    }

    const { error } = await supabase.from("rsvps").insert([
      {
        name: rsvpForm.name.trim(),
        guests: parseInt(rsvpForm.guests, 10),
        address: rsvpForm.address.trim(),
        attending: rsvpForm.attending,
      },
    ]);

    if (!error) {
      setRsvpSubmitted(true);
      setRsvpError("");
    } else {
      console.error(error);
      setRsvpError("Gagal mengirim RSVP. Pastikan tabel database sudah siap.");
      setTimeout(() => setRsvpError(""), 4000);
    }
  };

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWishName.trim() || !newWishMessage.trim()) return;

    if (!isSupabaseConfigured) {
      const demoItem: WishItem = {
        id: `local-${Date.now()}`,
        name: newWishName.trim(),
        relation: newWishRelation,
        message: newWishMessage.trim(),
        time: "Baru saja",
      };
      setWishesList((prev) => [demoItem, ...prev]);
      setNewWishMessage("");
      setWishSuccess(true);
      setCurrentPage(1);
      setTimeout(() => setWishSuccess(false), 3000);
      return;
    }

    const { data, error } = await supabase
      .from("wishes")
      .insert([
        {
          name: newWishName.trim(),
          relation: newWishRelation,
          message: newWishMessage.trim(),
        },
      ])
      .select();

    if (!error && data && data[0]) {
      const newWish: WishItem = {
        id: data[0].id,
        name: data[0].name,
        relation: data[0].relation,
        message: data[0].message,
        time: "Baru saja",
      };
      setWishesList((prev) => [newWish, ...prev]);
      setNewWishMessage("");
      setWishSuccess(true);
      setCurrentPage(1);
      setTimeout(() => setWishSuccess(false), 3000);
      setWishError("");
    } else {
      console.error(error);
      setWishError("Gagal mengirim ucapan. Pastikan tabel database sudah siap.");
      setTimeout(() => setWishError(""), 4000);
    }
  };

  // Lock background scrolling only while cover is closed or lightbox is open
  useEffect(() => {
    const shouldLock = stage !== "opened" || selectedImage !== null;
    if (shouldLock) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [stage, selectedImage]);

  const handleOpenInvitation = () => {
    if (stage !== "cover") return;

    // Trigger audio directly inside user click gesture for mobile browsers
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlayingMusic(true))
        .catch(() => setIsPlayingMusic(false));
    }

    setStage("sliding-up");
    setTimeout(() => setStage("curtain-opening"), 400);
    setTimeout(() => setStage("opened"), 1450);
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlayingMusic) {
      audioRef.current.pause();
      setIsPlayingMusic(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlayingMusic(true))
        .catch(() => setIsPlayingMusic(false));
    }
  };

  const handleAddToCalendar = () => {
    const title = encodeURIComponent(WEDDING_DATA.calendar.title);
    const details = encodeURIComponent(WEDDING_DATA.calendar.details);
    const location = encodeURIComponent(WEDDING_DATA.calendar.location);
    const dates = WEDDING_DATA.calendar.datesUtc;
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
    window.open(url, "_blank");
  };

  const isCoverSlidUp =
    stage === "sliding-up" || stage === "curtain-opening" || stage === "opened";
  const isCurtainOpen = stage === "curtain-opening" || stage === "opened";

  return (
    <div className="relative w-full min-h-dvh bg-[#1c1510] flex justify-center select-none text-[#3a281a] font-montserrat">
      {/* Global Custom Toast Popup for Errors */}
      {(rsvpError || wishError) && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[100] bg-rose-950/95 border border-rose-400/35 text-rose-100 px-5 py-3 rounded-full shadow-2xl backdrop-blur-md flex items-center gap-3 animate-fadeIn w-[90%] max-w-[400px]">
          <svg
            className="w-5 h-5 text-rose-300 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="text-xs font-medium tracking-wide flex-1">
            {rsvpError || wishError}
          </span>
          <button
            type="button"
            onClick={() => {
              setRsvpError("");
              setWishError("");
            }}
            className="text-rose-300 hover:text-white transition-colors cursor-pointer text-lg leading-none"
          >
            &times;
          </button>
        </div>
      )}

      {/* Background Wedding Music */}
      <audio
        ref={audioRef}
        loop
        src={WEDDING_DATA.musicSrc}
        preload="none"
      />

      <BackgroundVideo />

      {/* MAIN SCROLLABLE VINTAGE CREAM INVITATION CONTAINER */}
      <div
        className={`relative z-10 w-full max-w-[430px] mx-auto bg-transparent flex flex-col overflow-x-clip shadow-[0_0_80px_rgba(15,10,6,0.75)] border-x border-[#c9b496]/35 transition-opacity duration-700 ease-out ${
          isCurtainOpen ? "opacity-100" : "opacity-0"
        }`}
      >
        <IntroQuote toggleMusic={toggleMusic} isPlayingMusic={isPlayingMusic} />
        <GroomBride />
        <CountDate handleAddToCalendar={handleAddToCalendar} />
        <EventDetails />
        <LoveStory />
        <Gallery setSelectedImage={setSelectedImage} />

        {/* RSVP SECTION OVER EDITORIAL COUPLE PHOTO BACKDROP */}
        <section className="px-5 py-20 border-t border-double border-[#bda37c]/70 relative overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <Image
              src="/aset_gambar/gallery-1.webp"
              alt="Latar Foto Mempelai RSVP"
              fill
              sizes="(max-width: 430px) 100vw, 430px"
              className="object-cover object-top vintage-photo-tone"
            />
            <div className="absolute inset-0 bg-[#23170f]/58" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1e130c]/72 via-[#2a1c12]/38 to-[#1e130c]/75" />
          </div>
          <div className="relative z-10">
            <RsvpForm
              rsvpForm={rsvpForm}
              setRsvpForm={setRsvpForm}
              rsvpSubmitted={rsvpSubmitted}
              handleRsvpSubmit={handleRsvpSubmit}
            />
          </div>
        </section>

        <WeddingGift
          activeGift={activeGift}
          setActiveGift={setActiveGift}
          copiedId={copiedId}
          handleCopy={handleCopy}
        />

        <BestWishes
          wishesList={wishesList}
          newWishName={newWishName}
          setNewWishName={setNewWishName}
          newWishRelation={newWishRelation}
          setNewWishRelation={setNewWishRelation}
          newWishMessage={newWishMessage}
          setNewWishMessage={setNewWishMessage}
          wishSuccess={wishSuccess}
          handleWishSubmit={handleWishSubmit}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          itemsPerPage={itemsPerPage}
        />

        <Footer />
      </div>

      <Curtain stage={stage} isCurtainOpen={isCurtainOpen} />
      <Cover
        stage={stage}
        isCoverSlidUp={isCoverSlidUp}
        handleOpenInvitation={handleOpenInvitation}
        guestName={guestName}
      />
      <LightboxModal
        selectedImage={selectedImage}
        setSelectedImage={setSelectedImage}
        galleryImages={GALLERY_IMAGES}
      />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#1c1510]" />}>
      <WeddingContent />
    </Suspense>
  );
}
