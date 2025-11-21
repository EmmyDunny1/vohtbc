"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ProvostMessage() {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* IMAGE SECTION — slides down */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative w-[350px] h-[350px] rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <Image
                src="/assets/ProvostImg.jpg" // <-- Replace with the actual image path in /public
                alt="Provost"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* TEXT SECTION — slides up */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 4.0, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-gray-900 tracking-tight">
              Message From the Provost
            </h2>

            <p className="text-gray-700 leading-relaxed text-lg">
              At{" "}
              <span className="font-semibold">
                His Coming Evangelical Seminary
              </span>
              , our mission is to raise leaders who are grounded in Scripture,
              spiritually disciplined, and equipped to influence their world for
              Christ.
            </p>

            <p className="text-gray-700 leading-relaxed text-lg">
              As you join this community, my prayer is that you discover your
              purpose, sharpen your calling, and become a vessel God can trust
              with Kingdom work. Welcome to an environment where spiritual
              growth, academic excellence, and character formation blend
              beautifully.
            </p>

            <p className="text-gray-900 font-semibold text-xl pt-2">
              — Provost
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
