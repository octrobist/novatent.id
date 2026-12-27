jQuery(document).ready(function () {
  var $form = jQuery('#contact-form');
  if (!$form.length) {
    return;
  }

  $form.on('submit', function (e) {
    e.preventDefault();
    var $btn = $form.find('button[type="submit"]');
    $btn.prop('disabled', true);

    jQuery.ajax({
      url: 'contact.php',
      data: $form.serialize(),
      type: 'POST',
      dataType: 'json',
      success: function (res) {
        if (res && res.ok) {
          swal({
            title: 'Terima Kasih!',
            text: res.message || 'Permintaan Anda berhasil dikirim. Tim NOVATENT akan segera menghubungi Anda.',
            icon: 'success',
            timer: 3500
          }).then(function () {
            $form[0].reset();
          });
        } else {
          swal({
            title: 'Mohon Maaf',
            text: (res && res.message) ? res.message : 'Terjadi kendala saat mengirim pesan. Silakan hubungi WhatsApp 0822 2926 5454.',
            icon: 'error',
            timer: 4000
          });
        }
      },
      error: function (xhr) {
        var msg = 'Pengiriman sedang mengalami kendala. Silakan hubungi kami langsung via WhatsApp 0822 2926 5454.';
        if (xhr.responseJSON && xhr.responseJSON.message) {
          msg = xhr.responseJSON.message;
        }
        swal({
          title: 'Gagal Mengirim',
          text: msg,
          icon: 'error',
          timer: 4500
        });
      },
      complete: function () {
        $btn.prop('disabled', false);
      }
    });
  });
});
