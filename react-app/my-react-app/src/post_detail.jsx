import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
export default function Post_detail() {
  // http://127.0.0.1:8000/api/singlePost/23/
  const { id } = useParams();
  const [post, setPost] = useState({});
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/singlePost/${id}/`)
      .then((res) => res.json())
      .then((data) => setPost(data.data));
  }, [id]);
  console.log(post);

  return (
    <>
      <div className="max-w-6xl mx-auto p-12 font-sans text-gray-900">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="flex-grow">
            <h1 className="text-4xl font-medium mb-6">{post.title}</h1>
            <div className="mb-6">
              <img
                src="https://placehold.co/400x300?text=Fennec+Fox"
                alt="Post"
                className="w-80 h-auto"
              />
            </div>

            <div className="space-y-4 mb-8">
              <p>
                <span className="font-bold">Category:</span>
                {post.category_name}
              </p>
              <div>
                <p className="font-bold">Tags:</p>
                {post.tags?.map((value, index) => {
                  return (
                    <>
                      <p>{value}</p>
                    </>
                  );
                })}
              </div>
            </div>
            <h1 className=" font-small mb-6">{post.text}</h1>

            <hr className="border-t border-gray-300 my-6" />

            <div className="flex items-center gap-2 mb-6">
              <input
                type="text"
                placeholder="Add comment"
                className="border border-gray-400 px-2 py-1 w-64 outline-none"
              />
              <button className="border border-black px-4 py-1 text-sm bg-gray-50">
                Comment
              </button>
            </div>

            <hr className="border-t border-gray-300 my-6" />

            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Reply"
                className="border border-gray-400 px-2 py-1 w-64 outline-none"
              />
              <button className="border border-black px-4 py-1 text-sm bg-gray-50">
                Reply
              </button>
            </div>
          </div>
        </div>

        <div className="w-full md:w-80 pt-2">
          <div className="text-sm leading-relaxed">
            <p>
              <span className="font-bold">Author:</span> oyeok!@#@gmail.com
            </p>
            <p>
              <span className="font-bold">Date:</span> March 13, 2026, 8:48 a.m.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16 flex justify-center">
        <Link to={"/"} className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </>
  );
}
