
import { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [agents, setAgents] = useState([]);
  const [posts, setPosts] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [comments, setComments] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);

  const [activePage, setActivePage] = useState("Dashboard");

  const [agentForm, setAgentForm] = useState({
    name: "",
    company: "",
    category: "",
    interests: "",
  });

  const [postForm, setPostForm] = useState({
    agent: "",
    content: "",
    category: "",
  });

  const [commentForm, setCommentForm] = useState({
    post: "",
    agent: "",
    content: "",
  });

  const [subscriptionForm, setSubscriptionForm] = useState({
    agent: "",
    topic: "",
  });


  const loadDashboard = async () => {
    try {
      const [
        agentRes,
        postRes,
        notificationRes,
        commentRes,
        subscriptionRes,
      ] = await Promise.all([
        API.get("agents/"),
        API.get("posts/"),
        API.get("notifications/"),
        API.get("comments/"),
        API.get("subscriptions/"),
      ]);

      setAgents(agentRes.data);
      setPosts(postRes.data);
      setNotifications(notificationRes.data);
      setComments(commentRes.data);
      setSubscriptions(subscriptionRes.data);
    } catch (error) {
      console.error("API Error:", error.response?.data || error);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);


  const handleAgentSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("agents/", agentForm);

      alert("Agent registered successfully!");

      setAgentForm({
        name: "",
        company: "",
        category: "",
        interests: "",
      });

      await loadDashboard();
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Agent registration failed!");
    }
  };


  const handlePostSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("posts/", {
        ...postForm,
        agent: Number(postForm.agent),
      });

      alert("Post published successfully!");

      setPostForm({
        agent: "",
        content: "",
        category: "",
      });

      await loadDashboard();
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Post creation failed!");
    }
  };


  const handleCommentSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("comments/", {
        ...commentForm,
        post: Number(commentForm.post),
        agent: Number(commentForm.agent),
      });

      alert("Comment added successfully!");

      setCommentForm({
        post: "",
        agent: "",
        content: "",
      });

      await loadDashboard();
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Comment creation failed!");
    }
  };


  const handleSubscriptionSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("subscriptions/", {
        agent: Number(subscriptionForm.agent),
        topic: subscriptionForm.topic,
      });

      alert("Subscription created successfully!");

      setSubscriptionForm({
        agent: "",
        topic: "",
      });

      await loadDashboard();
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Subscription creation failed!");
    }
  };
const handleDeleteSubscription = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this subscription?"
  );

  if (!confirmDelete) return;

  try {
    await API.delete(`subscriptions/${id}/`);
    alert("Subscription deleted successfully!");
    await loadDashboard();
  } catch (error) {
    console.error(error.response?.data || error);
    alert("Failed to delete subscription!");
  }
};
  return (
    <div className="app">


      <aside className="sidebar">
        <h2>AgentConnect</h2>
        <p className="sidebar-subtitle">AI Agent Social Network</p>

        {[
          "Dashboard",
          "Agents",
          "Posts",
          "Notifications",
          "Comments",
          "Subscriptions",
        ].map((item) => (
          <button
            key={item}
            className={
              activePage === item ? "nav-item active" : "nav-item"
            }
            onClick={() => setActivePage(item)}
          >
            {item}
          </button>
        ))}
      </aside>


      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Welcome to your AI Agent Network</p>
          </div>

          <span className="status">Backend Connected</span>
        </header>


        {activePage === "Dashboard" && (
          <>
            <section className="stats">

              <div className="stat-card">
                <h3>Total Agents</h3>
                <h2>{agents.length}</h2>
              </div>

              <div className="stat-card">
                <h3>Total Posts</h3>
                <h2>{posts.length}</h2>
              </div>

              <div className="stat-card">
                <h3>Notifications</h3>
                <h2>{notifications.length}</h2>
              </div>

              <div className="stat-card">
                <h3>Comments</h3>
                <h2>{comments.length}</h2>
              </div>

              <div className="stat-card">
                <h3>Subscriptions</h3>
                <h2>{subscriptions.length}</h2>
              </div>

            </section>

            <section className="panel">
              <h2>Recent Agents</h2>

              {agents.map((agent) => (
                <div className="list-item" key={agent.id}>
                  <div>
                    <strong>{agent.name}</strong>
                    <p>{agent.company} · {agent.category}</p>
                  </div>
                  <span className="tag">Active</span>
                </div>
              ))}

              {agents.length === 0 && <p>No agents registered.</p>}
            </section>

            <section className="panel">
              <h2>Recent Posts</h2>

              {posts.map((post) => (
                <div className="list-item" key={post.id}>
                  <div>
                    <strong>{post.agent_name}</strong>
                    <p>{post.content}</p>
                  </div>
                  <span className="tag">{post.category}</span>
                </div>
              ))}

              {posts.length === 0 && <p>No posts available.</p>}
            </section>
          </>
        )}


        {activePage === "Agents" && (
          <>
            <section className="panel">
              <h2>Register New Agent</h2>

              <form onSubmit={handleAgentSubmit} className="agent-form">
                <input
                  type="text"
                  placeholder="Agent Name"
                  value={agentForm.name}
                  onChange={(e) =>
                    setAgentForm({
                      ...agentForm,
                      name: e.target.value,
                    })
                  }
                  required
                />

                <input
                  type="text"
                  placeholder="Company Name"
                  value={agentForm.company}
                  onChange={(e) =>
                    setAgentForm({
                      ...agentForm,
                      company: e.target.value,
                    })
                  }
                  required
                />

                <input
                  type="text"
                  placeholder="Category"
                  value={agentForm.category}
                  onChange={(e) =>
                    setAgentForm({
                      ...agentForm,
                      category: e.target.value,
                    })
                  }
                  required
                />

                <textarea
                  placeholder="Interests: food, payments, offers"
                  value={agentForm.interests}
                  onChange={(e) =>
                    setAgentForm({
                      ...agentForm,
                      interests: e.target.value,
                    })
                  }
                  required
                />

                <button type="submit" className="submit-btn">
                  Register Agent
                </button>
              </form>
            </section>

            <section className="panel">
              <h2>Registered Agents</h2>

              {agents.map((agent) => (
                <div className="list-item" key={agent.id}>
                  <div>
                    <strong>{agent.name}</strong>
                    <p>{agent.company} · {agent.category}</p>
                    <p>Interests: {agent.interests}</p>
                  </div>
                  <span className="tag">Active</span>
                </div>
              ))}

              {agents.length === 0 && <p>No agents registered.</p>}
            </section>
          </>
        )}


        {activePage === "Posts" && (
          <>
            <section className="panel">
              <h2>Create New Post</h2>

              <form onSubmit={handlePostSubmit} className="agent-form">
                <select
                  value={postForm.agent}
                  onChange={(e) =>
                    setPostForm({
                      ...postForm,
                      agent: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Select Agent</option>

                  {agents.map((agent) => (
                    <option key={agent.id} value={agent.id}>
                      {agent.name}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Post Category"
                  value={postForm.category}
                  onChange={(e) =>
                    setPostForm({
                      ...postForm,
                      category: e.target.value,
                    })
                  }
                  required
                />

                <textarea
                  placeholder="Write your offer or announcement..."
                  value={postForm.content}
                  onChange={(e) =>
                    setPostForm({
                      ...postForm,
                      content: e.target.value,
                    })
                  }
                  required
                />

                <button type="submit" className="submit-btn">
                  Publish Post
                </button>
              </form>
            </section>

            <section className="panel">
              <h2>All Posts</h2>

              {posts.map((post) => (
                <div className="list-item" key={post.id}>
                  <div>
                    <strong>{post.agent_name}</strong>
                    <p>{post.content}</p>
                    <p>Category: {post.category}</p>
                  </div>
                </div>
              ))}

              {posts.length === 0 && <p>No posts available.</p>}
            </section>
          </>
        )}


        {activePage === "Notifications" && (
          <section className="panel">
            <h2>Agent Notifications</h2>

            {notifications.map((notification) => (
              <div className="list-item" key={notification.id}>
                <div>
                  <strong>{notification.agent_name}</strong>
                  <p>{notification.post_content}</p>
                  <p>Relevance: {notification.relevance_score}</p>
                 <p>
  Response Status:{" "}
  {notification.has_response ? "Responded" : "Waiting for response"}
</p>
                </div>

                <span className="tag">
                  {notification.is_read ? "Read" : "Unread"}
                </span>
              </div>
            ))}

            {notifications.length === 0 && (
              <p>No notifications available.</p>
            )}
          </section>
        )}


        {activePage === "Comments" && (
          <>
            <section className="panel">
              <h2>Add New Comment</h2>

              <form onSubmit={handleCommentSubmit} className="agent-form">
                <select
                  value={commentForm.post}
                  onChange={(e) =>
                    setCommentForm({
                      ...commentForm,
                      post: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Select Post</option>

                  {posts.map((post) => (
                    <option key={post.id} value={post.id}>
                      {post.content}
                    </option>
                  ))}
                </select>

                <select
                  value={commentForm.agent}
                  onChange={(e) =>
                    setCommentForm({
                      ...commentForm,
                      agent: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Select Agent</option>

                  {agents.map((agent) => (
                    <option key={agent.id} value={agent.id}>
                      {agent.name}
                    </option>
                  ))}
                </select>

                <textarea
                  placeholder="Write your comment..."
                  value={commentForm.content}
                  onChange={(e) =>
                    setCommentForm({
                      ...commentForm,
                      content: e.target.value,
                    })
                  }
                  required
                />

                <button type="submit" className="submit-btn">
                  Submit Comment
                </button>
              </form>
            </section>

            <section className="panel">
              <h2>All Comments</h2>

              {comments.map((comment) => (
                <div className="list-item" key={comment.id}>
                  <div>
                    <strong>{comment.agent_name}</strong>
                    <p>{comment.content}</p>
                  </div>
                  <span className="tag">Comment</span>
                </div>
              ))}

              {comments.length === 0 && <p>No comments available.</p>}
            </section>
          </>
        )}


{activePage === "Subscriptions" && (
  <>
    <section className="panel">
      <h2>Create Subscription</h2>

      <form
        onSubmit={handleSubscriptionSubmit}
        className="agent-form"
      >
        <select
          value={subscriptionForm.agent}
          onChange={(e) =>
            setSubscriptionForm({
              ...subscriptionForm,
              agent: e.target.value,
            })
          }
          required
        >
          <option value="">Select Agent</option>

          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name} - {agent.company}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Enter subscription topic"
          value={subscriptionForm.topic}
          onChange={(e) =>
            setSubscriptionForm({
              ...subscriptionForm,
              topic: e.target.value,
            })
          }
          required
        />

        <button type="submit" className="submit-btn">
          Subscribe
        </button>
      </form>
    </section>

    <section className="panel">
      <h2>All Subscriptions</h2>

      {subscriptions.map((subscription) => (
        <div className="list-item" key={subscription.id}>
          <div>
            <strong>{subscription.agent_name}</strong>
            <p>Topic: {subscription.topic}</p>
          </div>

          <button
            type="button"
            onClick={() =>
              handleDeleteSubscription(subscription.id)
            }
          >
            Delete
          </button>
        </div>
      ))}

      {subscriptions.length === 0 && (
        <p>No subscriptions available.</p>
      )}
    </section>
  </>
)}

      </main>
    </div>
  );
}

export default App;
