import { useEffect, useState } from "react";
import auth from "./config";

const Blogs = () => {

  const [blogs, setBlogs] = useState([]);
  const [admin, setAdmin] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    link: ""
  });

  useEffect(() => {

    fetchBlogs();

    auth.onAuthStateChanged((user) => {

      if (user && user.uid === "dFiy6GlAWchhh7gALqXLZBZlAh43") {
        console.log("Admin logged in");
        setAdmin(true);
      } 
      else {
        console.log("Normal user");
        setAdmin(false);
      }

    });

  }, []);

  const fetchBlogs = async () => {

    try {
      const res = await fetch("https://my-portfolio-xyn8.onrender.com/blogs");
      const data = await res.json();
      setBlogs(data);
    } catch (error) {
      console.log("Error fetching blogs");
    }

  };

  const addBlog = async () => {

    try {

      await fetch("https://my-portfolio-xyn8.onrender.com/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      setForm({
        title: "",
        description: "",
        image: "",
        link: ""
      });

      fetchBlogs();

    } catch (error) {
      console.log("Error adding blog");
    }

  };

  const deleteBlog = async (id) => {

    try {

      await fetch(`https://my-portfolio-xyn8.onrender.com/${id}`, {
        method: "DELETE"
      });

      fetchBlogs();

    } catch (error) {
      console.log("Error deleting blog");
    }

  };

  return (
    <div className="p-10 bg-white min-h-screen">

      <h1 className="text-4xl text-violet-600 font-bold text-center mb-10">
        Blogs
      </h1>

      {/* ADMIN BLOG FORM */}

      {admin && (
        <div className="max-w-md mx-auto space-y-4 mb-10 border p-6 rounded shadow">

          <input
            placeholder="Title"
            value={form.title}
            className="border p-2 w-full"
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <input
            placeholder="Description"
            value={form.description}
            className="border p-2 w-full"
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <input
            placeholder="Image URL"
            value={form.image}
            className="border p-2 w-full"
            onChange={(e) =>
              setForm({ ...form, image: e.target.value })
            }
          />

          <input
            placeholder="Blog Link"
            value={form.link}
            className="border p-2 w-full"
            onChange={(e) =>
              setForm({ ...form, link: e.target.value })
            }
          />

          <button
            onClick={addBlog}
            className="bg-violet-600 text-white px-4 py-2 rounded w-full cursor-pointer"
          >
            Add Blog
          </button>

        </div>
      )}

      {/* NO BLOG MESSAGE */}

      {blogs.length === 0 && (
        <p className="text-center text-gray-500 text-lg">
          No blogs added yet
        </p>
      )}

      {/* BLOG LIST */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {blogs.map((blog) => (

          <div
            key={blog._id}
            className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition"
          >

            <img
              src={blog.image}
              alt="blog"
              className="w-full h-40 object-cover"
            />

            <div className="p-4">

              <h2 className="text-xl font-bold">
                {blog.title}
              </h2>

              <p className="text-gray-600 text-sm mt-1">
                {blog.description}
              </p>

              <div className="flex gap-3 mt-4">

                  <button className="bg-violet-600 text-white px-3 py-1 rounded cursor-pointer">
                    Read
                  </button>

                {admin && (
                  <button
                    onClick={() => deleteBlog(blog._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
                  >
                    Delete
                  </button>
                )}

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Blogs;