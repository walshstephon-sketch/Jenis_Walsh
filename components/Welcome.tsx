import React from 'react';

export const Welcome: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto text-center border-y-2 border-stone-100 py-12">
        <h3 className="font-script text-5xl text-gold-DEFAULT mb-8">Welcome</h3>
        <p className="font-serif text-lg md:text-xl text-stone-700 leading-relaxed italic">
          “Everyone is warmly welcomed with love and joy.
          <br className="hidden md:block" />
          Your presence means more to us than any gift.
          <br className="hidden md:block" />
          Friends and relatives, you are not just guests —
          <br className="hidden md:block" />
          you are family. Come, celebrate with us and be blessed.”
        </p>
        <div className="mt-8 font-cinzel font-bold text-stone-900 tracking-widest text-sm">
            - THE FAMILIES
        </div>
      </div>
    </section>
  );
};