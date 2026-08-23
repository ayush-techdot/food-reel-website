import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/reels.css";
import { Link } from "react-router-dom";
import { TbLogout } from "react-icons/tb";
import { CiHeart } from "react-icons/ci";

const Home = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [activeItemId, setActiveItemId] = useState(null);
  const videoRefs = useRef({});

  const setVideoRef = (id) => (el) => {
    if (el) {
      videoRefs.current[id] = el;
    }
  };

  useEffect(() => {
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemIdAttr = entry.target.getAttribute("data-item-id");
            if (itemIdAttr) setActiveItemId(itemIdAttr);
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    const videos = Object.entries(videoRefs.current);
    videos.forEach(([id, el]) => {
      if (!el) return;
      el.setAttribute("data-item-id", id);
      observer.observe(el);
    });

    return () => {
      videos.forEach(([, el]) => {
        if (el) observer.unobserve(el);
      });
      observer.disconnect();
    };
  }, [items]);

  const fetchItems = async () => {
    try {
      const response = await axios.get("/api/food/", {
        withCredentials: true,
      });
      const fetchedItems = response.data.foodItems || [];
      setItems(fetchedItems);
      if (fetchedItems.length > 0) {
        setActiveItemId(String(fetchedItems[0]._id));
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        navigate("/register");
        return;
      }
      console.error("Error fetching food items", error);
    }
  };

  useEffect(() => {
    let isCancelled = false;

    const loadItems = async () => {
      try {
        const response = await axios.get("/api/food/", {
          withCredentials: true,
        });
        if (isCancelled) return;

        const fetchedItems = response.data.foodItems || [];
        setItems(fetchedItems);
        if (fetchedItems.length > 0) {
          setActiveItemId(String(fetchedItems[0]._id));
        }
      } catch (error) {
        if (isCancelled) return;
        if (error.response && error.response.status === 401) {
          navigate("/register");
          return;
        }
        console.error("Error fetching food items", error);
      }
    };

    loadItems();

    return () => {
      isCancelled = true;
    };
  }, [navigate]);

  const handleLike = async (foodId) => {
    try {
      await axios.post(
        "/api/food/like",
        { foodId },
        { withCredentials: true }
      );
      fetchItems();
    } catch (error) {
      if (error.response && error.response.status === 401) {
        navigate("/register");
        return;
      }
      console.error("Like action failed", error);
    }
  };

  const handleIndicatorClick = (itemId) => {
    const video = videoRefs.current[itemId];
    if (video) {
      video.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLogout = async () => {
    try {
      await axios.get("/api/auth/user/logout", {
        withCredentials: true,
      });
      navigate("/register");
    } catch (error) {
      console.error("Logout failed", error);
      // In case of any issue, still redirect to register
      navigate("/register");
    }
  };

  const handleChangeAccount = () => {
    navigate("/register");
  };

  return (
    <div className="reels-container">
      <div className="reels-wrapper" role="list">
        {items.map((item) => (
          <section
            key={item._id}
            className="reel-slide reel"
            role="listitem"
          >
            <video
              ref={setVideoRef(item._id)}
              className="reel-video"
              src={item.video}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />

            <div className="reel-content">
              <p className="reel-description">{item.description}</p>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  className="like-button"
                  onClick={() => handleLike(item._id)}
                >
                  <CiHeart style={{ marginRight: '4px' }} />
                  {item.likeCount || 0}
                </button>
                <Link to={"/food-partner/" + item.foodPartner}>
                  <button className="reel-button">Profile</button>
                </Link>
              </div>
              {item.foodUrl && (
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <a href={item.foodUrl} target="_blank" rel="noopener noreferrer">
                    <button className="order-button">Order</button>
                  </a>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      <div className="reel-indicators">
        {items.map((item) => (
          <div
            key={item._id}
            className={`indicator ${
              item._id === activeItemId ? "active" : ""
            }`}
            onClick={() => handleIndicatorClick(item._id)}
          />
        ))}
      </div>

      <button className="change-account-button" onClick={handleChangeAccount}>
        Change Account
      </button>

      <button className="logout-button" onClick={handleLogout}>
        <TbLogout />
      </button>
    </div>
  );
};

export default Home;
