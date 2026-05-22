const schema = {
  fields: [
    {
      name: "studentName",
      type: "text",
    },
    {
      name: "email",
      type: "email",
    },
  ],
};

export default function PreviewPage() {
  return (
    <div className="min-h-screen p-10">
      <h1 className="text-4xl font-bold mb-8">
        Dynamic Form Preview
      </h1>

      <form className="space-y-6 max-w-xl">
        {schema.fields.map((field) => (
          <div key={field.name}>
            <label className="block mb-2 font-semibold">
              {field.name}
            </label>

            <input
              type={field.type}
              className="w-full border p-3 rounded-xl"
            />
          </div>
        ))}

        <button className="px-6 py-3 bg-black text-white rounded-xl">
          Submit
        </button>
      </form>
    </div>
  );
}