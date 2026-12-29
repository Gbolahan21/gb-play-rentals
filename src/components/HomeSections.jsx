import { memo } from "react";
import {
  ArrowRight,
  Gamepad2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

export const Hero = memo(function Hero({ onBrowse }) {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={15} /> MAKE EVERY GET-TOGETHER COUNT
          </p>
          <h1>
            Good times.
            <br />
            <em>Great games.</em>
            <br />
            Zero stress.
          </h1>
          <p className="hero-text">
            Bring your picnic, hangout or celebration to life. Pick your
            favourite games, add them to your cart and let us handle the fun.
          </p>
          <div className="hero-actions">
            <button className="btn primary" onClick={onBrowse}>
              Explore our games <ArrowRight size={18} />
            </button>
            <span>
              <ShieldCheck size={17} /> Easy booking via WhatsApp
            </span>
          </div>
          <div className="hero-stats">
            <div>
              <b>PLAY</b>
              <small>More together</small>
            </div>
            <div>
              <b>LAUGH</b>
              <small>Make memories</small>
            </div>
            <div>
              <b>REPEAT</b>
              <small>Good times again</small>
            </div>
          </div>
        </div>
        <div className="hero-art">
          <img
            src="https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?auto=format&fit=crop&w=1200&q=90"
            alt="Friends enjoying a board game together"
          />
          <div className="floating-card">
            <span>🎲</span>
            <div>
              <b>Let the games begin!</b>
              <small>Your next hangout just got better.</small>
            </div>
          </div>
          <div className="hero-sticker">
            GOOD
            <br />
            VIBES
            <br />
            ONLY
          </div>
        </div>
      </div>
    </section>
  );
});

export const Benefits = memo(function Benefits() {
  return (
    <section className="benefits">
      <div className="wrap benefit-grid">
        <div>
          <Gamepad2 />
          <span>
            <b>Games for everyone</b>
            <small>Something for every kind of crew.</small>
          </span>
        </div>
        <div>
          <Truck />
          <span>
            <b>Convenient delivery</b>
            <small>Get your games where you need them.</small>
          </span>
        </div>
        <div>
          <MessageCircle />
          <span>
            <b>Simple booking</b>
            <small>Confirm your order on WhatsApp.</small>
          </span>
        </div>
      </div>
    </section>
  );
});

export const HowItWorks = memo(function HowItWorks() {
  return (
    <section className="how" id="how-it-works">
      <div className="wrap">
        <div className="section-heading centered">
          <div>
            <p className="eyebrow">NO COMPLICATED STEPS</p>
            <h2>
              How it <em>works.</em>
            </h2>
            <p>Three simple steps between you and a great time.</p>
          </div>
        </div>
        <div className="steps">
          <div>
            <span>01</span>
            <h3>Choose your games</h3>
            <p>
              Browse our collection and add the games you want to your cart.
            </p>
          </div>
          <div>
            <span>02</span>
            <h3>Review your total</h3>
            <p>
              See your rental fees, delivery fee and refundable 30% damage
              deposit clearly.
            </p>
          </div>
          <div>
            <span>03</span>
            <h3>Chat &amp; confirm</h3>
            <p>
              Send your order to WhatsApp. We&apos;ll confirm availability and
              payment details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
});

export const CallToAction = memo(function CallToAction({ onBrowse }) {
  return (
    <section className="cta wrap">
      <div>
        <p className="eyebrow">YOUR NEXT MEMORY STARTS HERE</p>
        <h2>
          Ready to make
          <br />
          <em>some memories?</em>
        </h2>
        <p>Pick your games and bring your people together.</p>
      </div>
      <button className="btn light" onClick={onBrowse}>
        Browse games <ArrowRight size={18} />
      </button>
    </section>
  );
});
