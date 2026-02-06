import Link from "next/link";
import React from "react";

const Giveaway = () => {
  const giveawayLink = "https://www.effectivegatecpm.com/wvha3ye6bx?key=d8ea81ea03dd149142bf1d99641872bb";

  return (
    <section className="min-h-screen from-gray-50 to-gray-200 py-12 px-6 flex justify-center">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12 space-y-10">

        {/* Header - clickable */}
        <Link href={giveawayLink} target="_blank" className="block text-center space-y-4 cursor-pointer">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800">
            Monthly $50 Amazon Gift Card Giveaway 🎁
          </h1>
          <p className="text-gray-600 text-lg">
            We host a monthly free giveaway exclusively for our social media followers.
            Every month, lucky winners are randomly selected!
          </p>
          <p className="text-green-600 font-semibold">
            100% Free to Enter – No Purchase Required!
          </p>
        </Link>

        {/* How to Enter - clickable */}
        <Link href={giveawayLink} target="_blank" className="block space-y-4 cursor-pointer">
          <h2 className="text-2xl font-bold text-gray-800">How to Enter</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Follow our page on Facebook, Instagram, or X (Twitter).</li>
            <li>Like the giveaway post.</li>
            <li>Comment and tag friends who would love to join.</li>
            <li>Sharing is optional but appreciated.</li>
          </ul>
        </Link>

        {/* Terms - clickable */}
        <Link href={giveawayLink} target="_blank" className="block space-y-4 cursor-pointer">
          <h2 className="text-2xl font-bold text-gray-800">Terms & Conditions</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Open to legal residents of the United States.</li>
            <li>Participants must be at least 18 years old.</li>
            <li>This promotion is not sponsored or endorsed by Meta.</li>
            <li>Giveaway ends January 26, 2026 at 11:59:59 p.m. ET.</li>
          </ul>
        </Link>

        {/* Prize Section - clickable */}
        <Link href={giveawayLink} target="_blank" className="block space-y-4 cursor-pointer">
          <h2 className="text-2xl font-bold text-gray-800">Prize & Winner Selection</h2>
          <div className="bg-gray-100 rounded-xl p-6 text-gray-700 space-y-3">
            <p>
              If our Facebook page reaches <strong>7,000 followers</strong> before the
              giveaway end date, one (1) winner will receive a <strong>$50 Amazon Gift Card</strong>.
            </p>
            <p>
              If the page does not reach 7,000 followers, one (1) winner will
              receive a <strong>$20 Amazon Gift Card</strong>.
            </p>
            <p>
              A winner will be selected in all cases, regardless of follower count.
            </p>
            <p>
              Individuals may win only one prize within any 30-day period.
            </p>
          </div>
        </Link>

        {/* CTA Button */}
        <div className="text-center pt-6">
          <Link
            href={giveawayLink}
            target="_blank"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105"
          >
            <button>Join Giveaway Now</button>
          </Link>
        </div>

        {/* Disclaimer - clickable */}
        <Link
          href={giveawayLink}
          target="_blank"
          className="block text-sm text-gray-400 text-center pt-4 cursor-pointer"
        >
          * Amazon is a registered trademark of Amazon.com, Inc. This giveaway is not affiliated with or endorsed by Amazon.
        </Link>

      </div>
    </section>
  );
};

export default Giveaway;
