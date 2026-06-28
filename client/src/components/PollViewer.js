import React, { useState, useEffect } from "react";
import axios from "axios";

const PollViewer = ({ pollId }) => {
  const [poll, setPoll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [userVoted, setUserVoted] = useState(false);

  const getAPI = () => {
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  };

  useEffect(() => {
    fetchPoll();
  }, [pollId]);

  const fetchPoll = async () => {
    try {
      const api = getAPI();
      const { data } = await api.get(`/polls/${pollId}`);
      setPoll(data);
      
      // Check if current user has voted
      const currentUserId = localStorage.getItem("userId");
      const hasVoted = data.options.some(opt => 
        opt.votes.includes(currentUserId)
      );
      setUserVoted(hasVoted);
    } catch (err) {
      console.error("Error fetching poll:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (optionIndex) => {
    if (userVoted) {
      alert("You've already voted on this poll");
      return;
    }

    try {
      setVoting(true);
      const api = getAPI();
      const { data } = await api.post(`/polls/${pollId}/vote`, {
        optionIndex,
      });
      setPoll(data);
      setUserVoted(true);
    } catch (err) {
      console.error("Error voting:", err);
      alert(err.response?.data?.message || "Failed to vote");
    } finally {
      setVoting(false);
    }
  };

  if (loading) {
    return <div className="poll-viewer">Loading poll...</div>;
  }

  if (!poll) {
    return <div className="poll-viewer">Poll not found</div>;
  }

  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.voteCount, 0);

  return (
    <div className="poll-viewer">
      <h4 className="poll-question">{poll.question}</h4>
      
      <div className="poll-options">
        {poll.options.map((option, index) => {
          const percentage = totalVotes > 0 ? (option.voteCount / totalVotes) * 100 : 0;
          const isSelected = userVoted && option.votes.includes(localStorage.getItem("userId"));

          return (
            <div 
              key={index}
              className={`poll-option ${isSelected ? "selected" : ""}`}
              onClick={() => handleVote(index)}
              style={{ cursor: userVoted ? "default" : "pointer" }}
            >
              <div className="option-bar" style={{ width: `${percentage}%` }}></div>
              <div className="option-content">
                <span className="option-text">{option.text}</span>
                <span className="option-vote-count">
                  {option.voteCount} {option.voteCount === 1 ? "vote" : "votes"}
                  {totalVotes > 0 && ` (${Math.round(percentage)}%)`}
                </span>
              </div>
              {isSelected && <span className="voted-badge">✓</span>}
            </div>
          );
        })}
      </div>

      <div className="poll-info">
        <p className="total-votes">
          {totalVotes} {totalVotes === 1 ? "vote" : "votes"}
        </p>
        {userVoted && <p className="voted-info">You voted</p>}
      </div>
    </div>
  );
};

export default PollViewer;
