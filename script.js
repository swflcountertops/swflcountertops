const requestForm = document.querySelector('#request-form');
if (requestForm) {
  const requestType = requestForm.querySelector('#request-type');
  const appointmentDetails = requestForm.querySelector('#appointment-details');
  const appointmentFields = appointmentDetails.querySelectorAll('input');
  const submitButton = requestForm.querySelector('button[type="submit"]');
  const requestStatus = requestForm.querySelector('#request-status');

  function updateRequestType() {
    const isAppointment = requestType.selectedIndex === 1;
    appointmentDetails.hidden = !isAppointment;
    appointmentFields.forEach(field => {
      field.disabled = !isAppointment;
      field.required = isAppointment;
    });
    submitButton.textContent = isAppointment ? 'Request Appointment' : 'Request Free Estimate';
  }

  requestType.addEventListener('change', updateRequestType);
  updateRequestType();

  requestForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitButton.disabled) return;

    const isAppointment = requestType.selectedIndex === 1;
    submitButton.disabled = true;
    requestStatus.textContent = 'Sending…';

    try {
      const response = await fetch(requestForm.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(requestForm),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error('Submission declined');

      requestForm.reset();
      updateRequestType();
      requestStatus.textContent = isAppointment
        ? 'Appointment request received. We’ll contact you to confirm availability.'
        : 'Estimate request received. We’ll be in touch.';
    } catch {
      requestStatus.textContent = 'We couldn’t send your request. Please try again or call (239) 766-1001.';
    } finally {
      submitButton.disabled = false;
    }
  });
}
