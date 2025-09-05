// components/FooterSubscription.jsx
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useState } from "react";
import Link from "next/link";
import { useTranslation } from '../utils/useTranslation';

const SignupSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Required"),
});

export default function FooterSubscription() {
  const [status, setStatus] = useState(null);
  const { t } = useTranslation();

  return (
    <footer className="bg-brown-700">
      <div className="max-w-7xl mx-auto p-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-xl text-white mb-4">Logo</h3>
            <p className="text-brown-100 mb-4">
              {t('footer.companyDescription')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 text-brown-100">
              <li><Link href="/" className="hover:text-white transition">{t('nav.home')}</Link></li>
              <li><Link href="/team" className="hover:text-white transition">{t('nav.ourTeam')}</Link></li>
              <li><Link href="/about" className="hover:text-white transition">{t('nav.about')}</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h4 className="font-semibold text-white mb-4">
              {t('footer.subscribe')}
            </h4>

            <Formik
              initialValues={{ email: "" }}
              validationSchema={SignupSchema}
              onSubmit={async (values, { setSubmitting, resetForm }) => {
                setStatus(null);
                try {
                  await axios.post("/api/subscribers", values);
                  setStatus({ ok: true, msg: t('footer.subscribed') });
                  resetForm();
                } catch (err) {
                  if (err.response?.status === 409) {
                    setStatus({ ok: false, msg: t('footer.alreadySubscribed') });
                  } else {
                    setStatus({ ok: false, msg: t('footer.subscriptionError') });
                  }
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-3" noValidate>
                  <div>
                    <Field
                      name="email"
                      type="email"
                      aria-label="Email"
                      className="w-full p-3 rounded text-black focus:outline-none focus:ring-2 focus:ring-brown-500"
                      placeholder={t('footer.email')}
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-300 text-sm mt-1"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-white text-brown-700 px-6 py-3 rounded font-semibold shadow hover:bg-brown-100 transition disabled:opacity-60"
                  >
                    {isSubmitting ? "..." : t('footer.subscribe')}
                  </button>

                  {/* Live status for screen readers */}
                  {status && (
                    <div role="status" aria-live="polite" className={`text-sm ${status.ok ? "text-green-300" : "text-red-300"}`}>
                      {status.msg}
                    </div>
                  )}
                </Form>
              )}
            </Formik>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-brown-600 pt-6 text-center text-brown-100">
          <p>&copy; 2025 i-otech. {t('footer.allRightsReserved')}</p>
        </div>
      </div>
    </footer>
  );
}
