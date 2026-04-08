import React from "react";
import "./NewsletterSection.css";

const NewsletterSection = () => {
  return (
    <section className="newsletter-section position-relative overflow-hidden py-5">

      {/* glow background */}
      <div className="newsletter-glow position-absolute top-0 start-50 translate-middle-x"></div>

      <div className="container position-relative">
        <div className="newsletter-card mx-auto text-center">

          {/* icon */}
          <div className="newsletter-icon mx-auto mb-4 d-flex align-items-center justify-content-center">
            <i className="fa-solid fa-envelope-open-text"></i>
          </div>

          <h2 className="newsletter-title text-white mb-3">
            اشترك في <span className="gradient-text">نشرتنا الإخبارية</span>
          </h2>

          <p className="newsletter-desc mb-4">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>

          {/* form */}
          <form className="d-flex flex-column flex-sm-row gap-3 newsletter-form mb-4">
            <input
              type="email"
              className=" newsletter-input "
              placeholder="أدخل بريدك الإلكتروني"
            />
            <button type="submit" className=" newsletter-btn">
              اشترك الآن
            </button>
          </form>

          {/* footer */}
          <div className="newsletter-footer d-flex flex-wrap justify-content-center align-items-center gap-3">

            <div className="d-flex align-items-center gap-3">
              <div className="avatars d-flex">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face" alt="" />
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face" alt="" />
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" alt="" />
              </div>

              <span>
                انضم لـ <span className="text-white">+10,000</span> مصور
              </span>
            </div>

            <span className="dot-separator d-none d-sm-inline">•</span>
            <span>بدون إزعاج</span>
            <span className="dot-separator d-none d-sm-inline">•</span>
            <span>إلغاء الاشتراك في أي وقت</span>

          </div>

        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
