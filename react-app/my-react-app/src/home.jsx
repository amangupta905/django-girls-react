import { useState, useEffect } from "react";
import "./home.css";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Home() {
  const [posts, setPost] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/allPost/")
      .then((res) => res.json())
      .then((data) => setPost(data?.data?.results || []))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className=" mt-4">
      <div className="d-flex justify-content-start mb-4">
        <nav aria-label="Page navigation">
          <ul className="pagination mb-0">
            <li className="page-item disabled">
              <a className="page-link" href="#">
                Previous
              </a>
            </li>
            <li className="page-item active">
              <a className="page-link" href="#">
                1
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                2
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                Next
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="row">
        {posts?.map((post) => (
          <div className="col-md-6 mb-4" key={post.id}>
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <div className="d-flex align-items-center mb-3">
                  <img
                    src={
                      post.thumbnail_image
                        ? `http://127.0.0.1:8000${post.thumbnail_image}`
                        : "https://via.placeholder.com/50"
                    }
                    alt="author"
                    className="rounded-circle me-3"
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "cover",
                    }}
                  />
                  <h5 className="mb-0">
                    <Link
                      to={`/post_detail/${post.id}`}
                      className="text-decoration-none text-primary"
                    >
                      {post.title}
                    </Link>
                  </h5>
                </div>

                <p className="text-muted mb-1 small">
                  <strong>Category:</strong> {post.category_name}
                </p>

                <p className="card-text text-secondary mb-3">
                  {post.text?.length > 100
                    ? `${post.text.substring(0, 100)}...`
                    : post.text}
                </p>

                <div className="mb-3">
                  {post.tags?.map((value, i) => (
                    <span
                      key={i}
                      className="badge bg-secondary me-1 font-weight-normal"
                    >
                      {value}
                    </span>
                  ))}
                </div>

                <div className="card-footer bg-transparent border-top-0 p-0 text-muted small">
                  modi@yopmail.com | March 17, 2026
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
