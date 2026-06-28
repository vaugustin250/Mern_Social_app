import React, { useState } from "react";
import axios from "axios";

const PollComponent = ({ postId, onPollCreated }) => {
  const [showPollForm, setShowPollForm] = useState(false);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [loading, setLoading] = useState(false);

  const getAPI = () => {
    return axios.create({
      baseURL: "/api",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    if (options.length < 5) {
      setOptions([...options, ""]);
    }
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleCreatePoll = async () => {
    if (!question.trim()) {
      alert("Poll question is required");
      return;
    }

    if (options.some(opt => !opt.trim())) {
      alert("All options must be filled");
      return;
    }

    try {
      setLoading(true);
      const api = getAPI();
      const { data } = await api.post("/polls", {
        question,
        options: options.filter(opt => opt.trim()),
        postId,
      });

      alert("Poll created successfully!");
      setQuestion("");
      setOptions(["", ""]);
      setShowPollForm(false);
      
      if (onPollCreated) {
        onPollCreated(data);
      }
    } catch (err) {
      console.error("Error creating poll:", err);
      alert(err.response?.data?.message || "Failed to create poll");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="poll-component">
      {!showPollForm ? (
        <button 
          className="btn btn-sm btn-outline"
          onClick={() => setShowPollForm(true)}
          title="Add a poll to this post"
        >
          📊 Add Poll
        </button>
      ) : (
        <div className="poll-form">
          <h4>Create a Poll</h4>

          <div className="form-group">
            <label>Question</label>
            <input
              type="text"
              className="form-control"
              placeholder="What's your question?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength="100"
            />
          </div>

          <div className="poll-options">
            <label>Options</label>
            {options.map((option, index) => (
              <div key={index} className="option-input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder={`Option ${index + 1}`}
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  maxLength="50"
                />
                {options.length > 2 && (
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => removeOption(index)}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          {options.length < 5 && (
            <button 
              className="btn btn-sm btn-secondary"
              onClick={addOption}
            >
              + Add Option
            </button>
          )}

          <div className="poll-actions">
            <button 
              className="btn btn-secondary"
              onClick={() => setShowPollForm(false)}
            >
              Cancel
            </button>
            <button 
              className="btn btn-primary"
              onClick={handleCreatePoll}
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Poll"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PollComponent;
