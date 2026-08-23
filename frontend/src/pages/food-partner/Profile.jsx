import React from "react";
import "../../styles/reels.css";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

const Profile = () => {
    // Route is `/food-partner/:profile` in `AppRoutes.jsx`
    const { profile: id } = useParams();
    const [profile, setProfile] = useState(null);
    const [videos, setVideos] = useState([]);
    const [selectedVideo, setSelectedVideo] = useState(null);

    useEffect(() => {
        if (!id) return;

        axios
          .get(`/api/food-partner/${id}`, {
            withCredentials: true,
          })
          .then((response) => {
            setProfile(response.data.foodPartner);
          })
          .catch((error) => {
            console.log(error);
          });
    }, [id]);

    useEffect(() => {
      if (!id) return;

      axios
        .get("/api/food", { withCredentials: true })
        .then((response) => {
          const foodItems = response.data.foodItems || [];
          const partnerVideos = foodItems.filter(
            (item) => String(item.foodPartner) === String(id)
          );
          setVideos(partnerVideos);
        })
        .catch((error) => {
          console.log(error);
          setVideos([]);
        });
    }, [id]);
    
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "grey",
        display: "flex",
        justifyContent: "center",
        padding: "clamp(12px, 2.5vw, 16px)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "min(420px, calc(100vw - 24px))",
          borderRadius: "clamp(16px, 3vw, 24px)",
          overflow: "hidden",
          backgroundColor: "#111",
          boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
        }}
      >
        {/* Top profile header */}
        <div
          style={{
            padding: "clamp(12px, 3vw, 16px)",
            background:
              "linear-gradient(135deg, #1f2937, #111827)", // dark gradient using similar tones
            color: "#fff",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(10px, 2.5vw, 12px)",
              marginBottom: "clamp(12px, 3vw, 16px)",
            }}
          >
            <div
              style={{
                width: "clamp(48px, 12vw, 56px)",
                height: "clamp(48px, 12vw, 56px)",
                borderRadius: "50%",
                background: "#f3f4f6",
                flexShrink: 0,
                overflow: "hidden",
              }}
            >
              <img
                src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png"
                alt={profile?.name || "Profile"}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "clamp(6px, 1.5vw, 8px)",
                minWidth: 0,
                flex: 1,
              }}
            >
              <div
                style={{
                  padding: "6px 12px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(0,0,0,0.35)",
                  color: "#fff",
                  fontSize: "clamp(12px, 3.2vw, 13px)",
                  fontWeight: 600,
                  width: "fit-content",
                  maxWidth: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {profile?.name || "business name"}
              </div>
              <div
                style={{
                  padding: "6px 12px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(0,0,0,0.35)",
                  color: "#e5e7eb",
                  fontSize: "clamp(11px, 3vw, 12px)",
                  width: "fit-content",
                  maxWidth: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {profile?.address || "Address"}
              </div>
              {profile?.websiteUrl && (
                <a
                  href={profile.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    alignSelf: "flex-start",
                    padding: "8px 18px",
                    background: "linear-gradient(135deg, #ff6b6b, #ff8e72)",
                    color: "#fff",
                    fontSize: "clamp(12px, 3.2vw, 13px)",
                    fontWeight: 600,
                    borderRadius: "999px",
                    textDecoration: "none",
                    boxShadow: "0 4px 12px rgba(255, 107, 107, 0.3)",
                    width: "fit-content",
                  }}
                >
                  Visit Site
                </a>
              )}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "4px",
              marginBottom: "8px",
              color: "#e5e7eb",
              fontSize: "13px",
            }}
          >
            <div style={{ textAlign: "center", flex: 1 }}>
              <div style={{ marginBottom: 4 }}>Total meals</div>
              <div style={{ fontWeight: 600, color: "#fff" }}>{videos.length}</div>
            </div>
            
          </div>

          <div
            style={{
              marginTop: "8px",
              height: "1px",
              width: "100%",
              background:
                "linear-gradient(90deg, transparent, rgba(249,250,251,0.5), transparent)",
            }}
          />
        </div>

        {/* Video grid */}
        <div
          style={{
            padding: "clamp(10px, 2.5vw, 12px) clamp(8px, 2vw, 10px) clamp(14px, 3vw, 16px)",
            backgroundColor: "transparent",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))",
              gap: "clamp(6px, 1.6vw, 10px)",
            }}
          >
            {videos.map((v) => (
              <div
                key={v._id}
                onClick={() => setSelectedVideo(v)}
                style={{
                  aspectRatio: "1 / 1",
                  backgroundColor: "#1f2937",
                  borderRadius: "clamp(6px, 1.8vw, 10px)",
                  border: "1px solid rgba(55,65,81,0.8)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#e5e7eb",
                  fontSize: "12px",
                  textTransform: "lowercase",
                  overflow: "hidden",
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                <video
                  src={v.video}
                  muted
                  playsInline
                  preload="metadata"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: "brightness(0.7)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: 700,
                    textShadow: "0 1px 8px rgba(0,0,0,0.8)",
                  }}
                >
                  Open
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedVideo && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.85)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
          onClick={() => setSelectedVideo(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '760px',
              borderRadius: '16px',
              overflow: 'hidden',
              backgroundColor: '#000',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedVideo(null)}
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 110,
                backgroundColor: 'rgba(0,0,0,0.65)',
                color: '#fff',
                border: 'none',
                borderRadius: '999px',
                width: 32,
                height: 32,
                cursor: 'pointer',
              }}
            >
              ✕
            </button>

            <video
              src={selectedVideo.video}
              controls
              autoPlay
              style={{
                width: '100%',
                height: 'calc(100vh - 120px)',
                maxHeight: 'calc(90vh)',
                objectFit: 'contain',
                backgroundColor: '#000',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;