"use client";

import { AuthForm } from "@/components/forms";

const LoginPage = () => {
  return (
    <div className="u-max-width-650" style={{ margin: "0 auto" }}>
      <section className="card u-margin-32">
        <AuthForm />
      </section>
    </div>
  );
};

export default LoginPage;
