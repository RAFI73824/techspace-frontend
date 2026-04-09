import React, { useEffect, useState, useRef, useCallback } from "react";
import { useParams } from "react-router-dom";
import "./CoursePlayer.css";
import CourseDashboard from "./CourseDashboard";
import LoginModal from "./LoginModal";

function CoursePlayer() {
  const { id } = useParams();

  const [sections, setSections] = useState([]);
  const [contentsMap, setContentsMap] = useState({});
  const [currentVideo, setCurrentVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [showSeek, setShowSeek] = useState("");
  const [currentSubtitle, setCurrentSubtitle] = useState("");

  // 🔥 NEW STATES
  const [watchTime, setWatchTime] = useState(
    Number(localStorage.getItem("watchTime")) || 0
  );
  const [showLogin, setShowLogin] = useState(false);

  const videoRef = useRef(null);
  const activeVideoRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  // ================= VIDEO URL =================
  const getVideoUrl = (url) => {
    if (!url) return "";
    return url.startsWith("http")
      ? url
      : `http://localhost:8081${url}`;
  };

  // ================= SUBTITLE =================
  const getSubtitleUrl = (url) => {
    if (!url) return "";
    const vtt = url.replace(/\.(mp4|mkv|webm)$/i, ".vtt");

    return vtt.startsWith("http")
      ? vtt
      : `http://localhost:8081${vtt}`;
  };

  // ================= SAVE PROGRESS =================
  const saveProgress = () => {
    if (!videoRef.current || !currentVideo || !userId) return;

    const video = videoRef.current;

    fetch("http://localhost:8081/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user: { id: userId },
        content: { id: currentVideo.id },
        lastWatchedSeconds: video.currentTime,
        duration: video.duration || 0
      })
    });
  };

  // ================= AUTO SAVE =================
  useEffect(() => {
    const interval = setInterval(() => {
      saveProgress();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentVideo]);

  // ================= WATCH TIME TRACK =================
  useEffect(() => {
    let interval;

    if (!user) {
      interval = setInterval(() => {
        setWatchTime((prev) => {
          const updated = prev + 1;
          localStorage.setItem("watchTime", updated);
          return updated;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [user]);

  // ================= BLOCK AFTER 1 HOUR =================
  useEffect(() => {
    if (!user && watchTime >= 3600) {
      setShowLogin(true);

      if (videoRef.current) {
        videoRef.current.pause();
      }
    }
  }, [watchTime, user]);

  // ================= RESET AFTER LOGIN =================
  useEffect(() => {
    if (user) {
      localStorage.removeItem("watchTime");
      setWatchTime(0);
      setShowLogin(false);
    }
  }, [user]);

  // ================= AUTO NEXT VIDEO =================
  const playNextVideo = () => {
    if (!currentVideo) return;

    const section = sections.find(sec =>
      (contentsMap[sec.id] || []).some(v => v.id === currentVideo.id)
    );

    if (!section) return;

    const list = contentsMap[section.id] || [];
    const index = list.findIndex(v => v.id === currentVideo.id);

    if (index !== -1 && index < list.length - 1) {
      const next = list[index + 1];
      setCurrentVideo(next);
      loadComments(next.id);
      loadProgress(next.id);
    }
  };

  // ================= SEEK =================
  const seekVideo = (seconds) => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = Math.min(
      video.duration || 0,
      Math.max(0, video.currentTime + seconds)
    );

    setShowSeek(seconds > 0 ? "forward" : "back");
    setTimeout(() => setShowSeek(""), 500);
  };

  // ================= KEYBOARD =================
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!videoRef.current) return;

      if (e.code === "Space") {
        e.preventDefault();
        videoRef.current.paused
          ? videoRef.current.play()
          : videoRef.current.pause();
      }

      if (e.code === "ArrowRight") seekVideo(10);
      if (e.code === "ArrowLeft") seekVideo(-10);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // ================= COMMENTS =================
  const loadComments = (contentId) => {
    fetch(`http://localhost:8081/api/comments/content/${contentId}`)
      .then(res => res.json())
      .then(setComments);
  };

  // ================= LOAD PROGRESS =================
  const loadProgress = (contentId) => {
    if (!userId) return;

    fetch(`http://localhost:8081/api/progress?userId=${userId}&contentId=${contentId}`)
      .then(res => res.ok ? res.json() : null)
      .then((data) => {
        if (data && videoRef.current) {
          videoRef.current.currentTime = data.lastWatchedSeconds || 0;
        }
      })
      .catch(() => {});
  };

  // ================= LOAD CONTENTS =================
  const loadContents = useCallback((sectionId, isFirst = false) => {
    fetch(`http://localhost:8081/api/contents/section/${sectionId}`)
      .then(res => res.json())
      .then((data) => {
        setContentsMap(prev => ({ ...prev, [sectionId]: data }));

        if (isFirst && data.length > 0) {
          setCurrentVideo(data[0]);
          loadComments(data[0].id);
          loadProgress(data[0].id);
        }
      });
  }, []);

  // ================= LOAD SECTIONS =================
  useEffect(() => {
    fetch(`http://localhost:8081/api/sections/course/${id}`)
      .then(res => res.json())
      .then((data) => {
        setSections(data);
        data.forEach((sec, index) => {
          loadContents(sec.id, index === 0);
        });
      });
  }, [id, loadContents]);

  // ================= SUBTITLE =================
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const track = video.textTracks[0];
    if (!track) return;

    track.mode = "hidden";

    const update = () => {
      const cues = track.activeCues;
      setCurrentSubtitle(cues?.length ? cues[0].text : "");
    };

    track.addEventListener("cuechange", update);

    return () => {
      track.removeEventListener("cuechange", update);
    };
  }, [currentVideo]);

  // ================= AUTO SCROLL =================
  useEffect(() => {
    if (activeVideoRef.current) {
      activeVideoRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }, [currentVideo]);

  return (
    <div className="player-page">

      <CourseDashboard courseId={id} />

      {/* 🔥 WARNING MESSAGE */}
      {!user && watchTime > 3000 && watchTime < 3600 && (
        <div className="limit-warning">
          ⚠️ Login required soon to continue watching
        </div>
      )}

      {/* SIDEBAR */}
      <div className="sidebar">
        {sections.map((sec) => (
          <div key={sec.id} className="section">
            <h4>{sec.title}</h4>

            {(contentsMap[sec.id] || []).map((c) => (
              <div
                key={c.id}
                ref={currentVideo?.id === c.id ? activeVideoRef : null}
                className={`video-item ${currentVideo?.id === c.id ? "active" : ""}`}
                onClick={() => {
                  setCurrentVideo(c);
                  loadComments(c.id);
                  loadProgress(c.id);
                }}
              >
                ▶ {c.title}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* VIDEO */}
      <div className="video-container">
        {!currentVideo ? (
          <h3>No videos</h3>
        ) : (
          <>
            <h2>{currentVideo.title}</h2>

            <div className="video-wrapper">
              <video
                ref={videoRef}
                key={currentVideo.videoUrl}
                className="video-player"
                controls
                onEnded={playNextVideo}
                onPause={saveProgress}
                crossOrigin="anonymous"
              >
                <source src={getVideoUrl(currentVideo.videoUrl)} type="video/mp4" />

                <track
                  src={getSubtitleUrl(currentVideo.videoUrl)}
                  kind="subtitles"
                  default
                />
              </video>

              {showSeek && <div className={`seek-icon ${showSeek}`}>⟳</div>}

              {currentSubtitle && (
                <div className="custom-subtitle">
                  {currentSubtitle}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* 🔥 LOGIN MODAL */}
      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
      />

    </div>
  );
}

export default CoursePlayer;