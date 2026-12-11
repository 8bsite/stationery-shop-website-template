'use client';

import { useState, type FormEvent } from 'react';

/**
 * The message form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function VisitForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    form.reset();
    setSent(true);
  };
  return (
    <form data-8b-placeholder="form" className="m-surface vi-form" action="#" method="post" noValidate onSubmit={submit}>
      <p className="m-text-4">Ask the shop</p>
      <div className="vi-pair">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__control" type="text" name="name" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__control" type="email" name="email" autoComplete="email" required />
        </label>
      </div>
      {" "}
      <label className="m-field">
        <span className="m-field__label">What is it about?</span>
        <select className="m-field__control" name="topic">
          <option>Holding something for me</option>
          <option>A print order</option>
          <option>A Thursday evening</option>
          <option>The Monthly Quire</option>
          <option>Something else</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Message</span>
        <textarea className="m-field__control" name="message" rows={5} required />
      </label>
      {" "}
      <button className="m-btn-2" type="submit">
        <span className="m-btn-2__label">Send to the shop</span>
      </button>
      {" "}
      <p className="m-text vi-status" role="status" hidden={!sent}>Thank you. We reply within one working day, usually sooner.</p>
    </form>
  );
}
