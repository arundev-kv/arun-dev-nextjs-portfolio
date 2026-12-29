'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon';

type ResumeFormat = 'pdf' | 'docx';
type Step = 'email' | 'choose';

async function requestResume(email: string, format?: ResumeFormat) {
  const response = await fetch('/api/resume/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(format ? { email, format } : { email }),
  });
  const contentType = response.headers.get('content-type') ?? '';

  if (contentType.includes('application/json')) {
    const data = (await response.json()) as { choose?: boolean; error?: string };
    if (!response.ok || data.error) {
      throw new Error(data.error || 'The résumé could not be downloaded.');
    }
    return data;
  }

  if (!response.ok) {
    throw new Error('The résumé could not be downloaded.');
  }

  const blob = await response.blob();
  const disposition = response.headers.get('content-disposition') ?? '';
  const filename = /filename="([^"]+)"/.exec(disposition)?.[1] ?? 'Arun_Dev_KV_Senior_React_Native_Engineer_Resume.pdf';
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Safari can cancel the download if the URL is released straight away.
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return null;
}

export default function ResumeDownload({ variant }: { variant: 'hero' | 'contact' }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const titleId = useId();
  const noteId = useId();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const resetDialog = () => {
    setStep('email');
    setEmail('');
    setError('');
    setPending(false);
  };

  const openDialog = () => {
    resetDialog();
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    inputRef.current?.focus();
  };

  const submitEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextEmail = email.trim();
    if (!nextEmail) {
      setError('Enter a valid email address.');
      return;
    }

    setPending(true);
    setError('');

    try {
      const result = await requestResume(nextEmail);
      if (result?.choose) {
        setEmail(nextEmail);
        setStep('choose');
        setPending(false);
        return;
      }
      closeDialog();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'The résumé could not be downloaded.');
      setPending(false);
    }
  };

  const chooseFormat = async (format: ResumeFormat) => {
    setPending(true);
    setError('');

    try {
      await requestResume(email, format);
      closeDialog();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'The résumé could not be downloaded.');
      setPending(false);
    }
  };

  const errorMessage = error ? (
    <p className="dialog-error" role="alert">
      {error}
    </p>
  ) : null;

  const dialog = (
    <dialog
      className="dialog"
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={resetDialog}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
    >
      <div className="dialog-body">
        <header className="dialog-header">
          <h2 id={titleId}>Download résumé</h2>
          <button className="icon-button" type="button" onClick={closeDialog} aria-label="Close">
            <Icon name="close" />
          </button>
        </header>

        {step === 'email' ? (
          <form onSubmit={submitEmail}>
            <label htmlFor={inputId}>Your email address</label>
            <input
              ref={inputRef}
              id={inputId}
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              aria-describedby={noteId}
              onChange={(event) => setEmail(event.target.value)}
            />
            <p className="dialog-note" id={noteId}>
              Your address is saved so Arun can see who downloaded his résumé. The PDF downloads straight away.
            </p>
            {errorMessage}
            <button className="button button-primary" type="submit" disabled={pending}>
              {pending ? 'Preparing…' : 'Download PDF'}
              <Icon name="download" />
            </button>
          </form>
        ) : (
          <>
            <p>Which format would you like?</p>
            {errorMessage}
            <div className="dialog-choices">
              <button className="button button-primary" type="button" disabled={pending} onClick={() => chooseFormat('pdf')}>
                PDF
              </button>
              <button className="button" type="button" disabled={pending} onClick={() => chooseFormat('docx')}>
                Word
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );

  return (
    <>
      {variant === 'hero' ? (
        <button className="button" type="button" onClick={openDialog}>
          Download résumé
          <Icon name="download" />
        </button>
      ) : (
        <button className="contact-row" type="button" onClick={openDialog}>
          <span>Résumé</span>
          <strong>Download</strong>
          <Icon name="download" />
        </button>
      )}
      {mounted ? createPortal(dialog, document.body) : null}
    </>
  );
}
