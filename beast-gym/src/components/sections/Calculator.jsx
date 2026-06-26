import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function Calculator() {
  const [form, setForm] = useState({ age: "", weight: "", height: "" });
  const [bmi, setBmi] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleCalculate = (e) => {
    e.preventDefault();
    const w = parseFloat(form.weight);
    const h = parseFloat(form.height) / 100;
    if (w > 0 && h > 0) {
      setBmi((w / (h * h)).toFixed(1));
    }
  };

  return (
    <section className="relative bg-beast-black py-16 md:py-24 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop"
        alt="Athlete"
        className="absolute left-0 top-0 h-full w-1/2 object-cover opacity-50 hidden md:block"
      />
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-end relative z-10">
        <form
          onSubmit={handleCalculate}
          className="bg-beast-dark/90 border border-white/10 p-6 sm:p-8 w-full md:w-[420px]"
        >
          <h3 className="font-heading text-white uppercase text-xl mb-1">
            Calculate Your
          </h3>
          <p className="text-beast-red text-xs uppercase tracking-widest mb-6">
            Body Mass Index
          </p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <Input
              label="Age"
              name="age"
              type="number"
              placeholder="25"
              value={form.age}
              onChange={handleChange}
            />
            <Input
              label="Weight"
              name="weight"
              type="number"
              unit="kg"
              placeholder="70"
              value={form.weight}
              onChange={handleChange}
            />
          </div>
          <div className="mb-6">
            <Input
              label="Height"
              name="height"
              type="number"
              unit="cm"
              placeholder="175"
              value={form.height}
              onChange={handleChange}
            />
          </div>

          <Button type="submit" className="w-full justify-center">
            Calculate Me
          </Button>

          {bmi && (
            <p className="text-white text-sm mt-4 text-center">
              Your BMI: <span className="text-beast-red font-semibold">{bmi}</span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
