import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../utils/usePageMeta';

const AboutPage: React.FC = () => {
  usePageMeta({
    title: 'About — The Blind Chef',
    description:
      'Built by a low vision developer after vision loss — a personal story about accessible cooking and why this site exists.',
  });
  return (
  <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 py-8">
    <article
      aria-labelledby="about-heading"
      className="bg-chef-surface dark:bg-chef-dark-surface border border-chef-border dark:border-chef-dark-border rounded-2xl shadow-lg p-6 sm:p-10"
    >
      <header className="mb-8">
        <h1
          id="about-heading"
          className="font-heading font-bold text-4xl text-chef-strong dark:text-chef-dark-strong leading-tight mb-3"
        >
          About The Blind Chef
        </h1>
        <p className="text-chef-muted dark:text-chef-dark-muted text-lg">
          A personal project born out of vision loss and a refusal to leave the kitchen.
        </p>
      </header>

      <div className="space-y-6 text-chef-muted dark:text-chef-dark-muted leading-relaxed">
        <section aria-labelledby="my-story-heading">
          <h2
            id="my-story-heading"
            className="font-heading text-2xl text-chef-strong dark:text-chef-dark-strong mb-3"
          >
            My story
          </h2>
          <p>
            My name is Allie. I'm a low vision user navigating life after significant vision loss —
            and one of the first things I refused to give up was cooking. The kitchen had always
            been a place of comfort and independence for me, and I wasn't ready to let that go.
          </p>
          <p className="mt-4">
            Adjusting has meant learning new techniques, being more deliberate about every step,
            and leaning heavily on clear, well-structured instructions. What I found was that most
            recipe sites aren't built with that in mind — small fonts, low contrast, cluttered
            layouts, and no thought for screen readers or keyboard navigation.
          </p>
        </section>

        <section aria-labelledby="why-heading">
          <h2
            id="why-heading"
            className="font-heading text-2xl text-chef-strong dark:text-chef-dark-strong mb-3"
          >
            Why this site exists
          </h2>
          <p>
            The Blind Chef Hub is my answer to that gap. Every recipe here is written to be
            genuinely usable — with high contrast, keyboard-navigable step-by-step instructions,
            screen reader landmarks, and a clean layout that doesn't get in your way.
          </p>
          <p className="mt-4">
            This is also a learning project. I'm teaching myself accessible web development
            alongside accessible cooking, and this site is where both of those things come
            together. It's proof that vision loss doesn't have to mean leaving the kitchen —
            or the internet — behind.
          </p>
        </section>

        <section aria-labelledby="cooking-heading">
          <h2
            id="cooking-heading"
            className="font-heading text-2xl text-chef-strong dark:text-chef-dark-strong mb-3"
          >
            Cooking is still for everyone
          </h2>
          <p>
            The recipes on this site range from quick weeknight dinners to cultural dishes I've
            loved for years. Some are simple, some take effort — but all of them are written with
            the assumption that you deserve clear, step-by-step guidance regardless of how you
            experience the screen in front of you.
          </p>
          <p className="mt-4">
            If you're also navigating vision loss, low vision, or any other disability and want
            to stay connected to cooking, I hope this site helps. You're not alone, and the
            kitchen is still yours.
          </p>
        </section>
      </div>

      <div className="mt-10 pt-6 border-t border-chef-border dark:border-chef-dark-border">
        <Link
          to="/recipes"
          className="inline-flex items-center min-h-[44px] px-8 py-3 rounded-lg border-2 border-chef-strong dark:border-chef-dark-strong bg-chef-strong dark:bg-chef-dark-strong text-white font-bold font-body hover:bg-transparent hover:text-chef-strong dark:hover:bg-transparent dark:hover:text-chef-dark-strong transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
        >
          Browse the recipes &rarr;
        </Link>
      </div>
    </article>
  </main>
  );
};

export default AboutPage;
