import { useState } from "react";

const Form = ({ open, onClose, onDone }) => {
  if (!open) return null;

  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [gender, setGender] = useState("");
  const [languages, setLanguages] = useState([]);
  const [email, setEmail] = useState("");

  const handleLanguage = (value) => {
    setLanguages((prev) =>
      prev.includes(value) ? prev.filter((l) => l !== value) : [...prev, value]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = {
      name: `${first} ${last}`,
      gender,
      language: languages.join(", "),
      email,
    };
    onDone(newUser);
  };

  return (
    <div className="fixed inset-0 flex items-center text-left justify-center text-black bg-black/50 z-50">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md relative">
        <i
          className="fa-solid fa-xmark absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
          onClick={onClose}
        ></i>

        <h2 className="text-xl font-semibold mb-2">Get Started Today!</h2>
        <p className="text-gray-500 mb-6">
          Fill in your details and take control of your tasks.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="flex gap-3">
            <div className="w-1/2">
              <label className="text-sm font-medium">First Name</label>
              <input
                type="text"
                required
                placeholder="Enter your first name"
                onChange={(e) => setFirst(e.target.value)}
                className="w-full bg-red-50 rounded-md p-2 mt-1"
              />
            </div>

            <div className="w-1/2">
              <label className="text-sm font-medium">Last Name</label>
              <input
                type="text"
                required
                placeholder="Enter your last name"
                onChange={(e) => setLast(e.target.value)}
                className="w-full bg-red-50 rounded-md p-2 mt-1"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Gender</label>
            <div className="flex gap-3 mt-1">
              <label className="flex items-center bg-red-50 gap-2">
                <input
                  type="radio"
                  name="Gender"
                  value="Male"
                  onChange={(e) => setGender(e.target.value)}
                />{" "}
                Male
              </label>
              <label className="flex items-center bg-red-50 gap-2">
                <input
                  type="radio"
                  name="Gender"
                  value="Female"
                  onChange={(e) => setGender(e.target.value)}
                />{" "}
                Female
              </label>
            </div>
          </div>

          <div className="space-y-1 mt-1">
            {["English", "Hindi", "Marathi"].map((lang) => (
              <label
                key={lang}
                className="flex items-center gap-2 bg-red-50 p-1"
              >
                <input
                  type="checkbox"
                  value={lang}
                  onChange={() => handleLanguage(lang)}
                />{" "}
                {lang}
              </label>
            ))}
          </div>

          <div>
            <label className="text-sm font-medium">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              required
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-red-50 rounded-md p-2 mt-1"
            />
          </div>
          <div className="flex items-start gap-2 text-sm">
            <input type="checkbox" required className="mt-1" />
            <p>
              I agree to the{" "}
              <span className="text-red-500 cursor-pointer">
                terms and conditions
              </span>
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600"
          >
            Done
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
