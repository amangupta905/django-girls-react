import "./Add_Post.css";
function Add_post() {
  return (
    <>
      <div className="add-post-container">
        <div className="add-post-card">
          <h2>Create Post</h2>

          <div className="form-group">
            <label>Title</label>
            <input type="text" placeholder="Enter title" />
          </div>
          <div className="form-group">
            <label>Text</label>
            <textarea placeholder="Write your content..."></textarea>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select>
              <option>Select category</option>
              <option>Education</option>
              <option>Technology</option>
              <option>Programming</option>
            </select>
          </div>

          <div className="form-group">
            <label>Tags</label>
            <input type="text" placeholder="e.g. Python, Django, React" />
          </div>

          <div className="form-group">
            <label>Thumbnail Image</label>
            <input type="file" />
          </div>

          <div className="form-group">
            <label>Upload Image</label>
            <input type="file" />
          </div>

          <div className="form-group checkbox">
            <input type="checkbox" />
            <span>Is private</span>
          </div>

          <button className="submit-btn">Create Post</button>
        </div>
      </div>
    </>
  );
}
export default Add_post;
