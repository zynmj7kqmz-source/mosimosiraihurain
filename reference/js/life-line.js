$(document).ready(function () {

  // reCAPTCHA実行関数
  function executeRecaptcha(form, formType) {
    grecaptcha.ready(function () {
      let action = formType === '1' ? 'contact_form1' : 'contact_form2';
      grecaptcha.execute(window.RECAPTCHA_SITE_KEY, { action: action })
        .then(function (token) {
          // トークンをhidden inputに設定
          let tokenInput = form.querySelector('input[name="recaptcha_response"]');

          if (!tokenInput) {
            tokenInput = document.createElement('input');
            tokenInput.type = 'hidden';
            tokenInput.name = 'recaptcha_response';
            form.appendChild(tokenInput);
          }
          tokenInput.value = token;
          form.submit(); // reCAPTCHA完了後にフォーム送信
        })
        .catch(function (error) {
	  // ユーザーにエラーメッセージを表示
          let errorPrefix = 'form' + formType + '_';
          $('#' + errorPrefix + 'conf_err_msg').text('問題が発生しました。再度入力してください。');
        });
    });
  }

  // 送信中フラグ
　let isSubmitting = false;

  // 両方のフォームのボタンに対応
  $("#form1_submit_btn, #form2_submit_btn").on("click", function (e) {

    e.preventDefault();

　　// 送信中は処理をブロック
    if (isSubmitting) {
      return false;
    }

    // 送信中フラグを立てる
    isSubmitting = true;

    // クリックされたボタンからフォームを特定
    let clickedButton = $(this);
    let currentForm = clickedButton.closest('form');

    // フォームタイプを取得してエラーメッセージIDのプレフィックスを決定
    let formType = currentForm.find('input[name="form_type"]').val();
    let errorPrefix = 'form' + formType + '_';

    // 他のフォームを一時的に無効化
    $('form').not(currentForm).find('input, textarea').prop('disabled', true);

    // 法人名（屋号）
    let corporation_name = currentForm.find('input[name="corporation_name"]').val();
    // ご住所
    let address = currentForm.find('input[name="address"]').val();
    // 名前
    let name = currentForm.find('input[name="name"]').val();
    // メールアドレス
    let email = currentForm.find('input[name="email"]').val();
    // 電話番号
    let tel_num = currentForm.find('input[name="tel_num"]').val();
    // お問い合わせ内容
    let inquiry = currentForm.find('textarea[name="inquiry"]').val();

　　// フォームを一時的に無効化
    $('form').find('input, textarea').prop('disabled', true);

    let is_error = false;

    const japaneseRegex = /^[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}\s]+$/u;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // バリデーションチェック
    // 法人名（屋号）が入力されているか
    if (!corporation_name) {
      $('#' + errorPrefix + 'corporation_name_err_msg').text('法人名（屋号）を入力してください');
      is_error = true;
    } else {
      $('#' + errorPrefix + 'corporation_name_err_msg').text('');
    }

    // ご住所が入力されているか
    if (!address) {
      $('#' + errorPrefix + 'address_err_msg').text('ご住所を入力してください');
      is_error = true;
    } else {
      $('#' + errorPrefix + 'address_err_msg').text('');
    }

    // 名前が漢字・カタカナ・ひらがなで入力されているか
    if (name) {
      if (!japaneseRegex.test(name)) {
        $('#' + errorPrefix + 'name_err_msg').text('ご氏名は漢字・カタカナ・ひらがなで入力してください');
        is_error = true;
      } else {
        $('#' + errorPrefix + 'name_err_msg').text('');
      }
    } else if (!name) {
      $('#' + errorPrefix + 'name_err_msg').text('ご氏名を入力してください');
      is_error = true;
    }

    // メールアドレスが正しく入力されているか
    if (email) {
      if (!emailRegex.test(email)) {
        $('#' + errorPrefix + 'email_err_msg').text('正しいメールアドレスを入力してください');
        is_error = true;
      } else {
        $('#' + errorPrefix + 'email_err_msg').text('');
      }
    } else {
      $('#' + errorPrefix + 'email_err_msg').text('メールアドレスを入力してください');
      is_error = true;
    }

    // 電話番号が10桁または11桁の数字で入力されているか
    if (tel_num) {
      if (!tel_num.match(/^\d{10,11}$/)) {
        $('#' + errorPrefix + 'tel_num_err_msg').text('電話番号は10桁または11桁の数字で入力してください');
        is_error = true;
      } else {
        $('#' + errorPrefix + 'tel_num_err_msg').text('');
      }
    } else if (!tel_num) {
      $('#' + errorPrefix + 'tel_num_err_msg').text('電話番号を入力してください');
      is_error = true;
    } else {
      $('#' + errorPrefix + 'tel_num_err_msg').text('');
    }

    // お問い合わせ内容が入力されているか
    if (!inquiry) {
      $('#' + errorPrefix + 'inquiry_err_msg').text('お問い合わせ内容を入力してください');
      is_error = true;
    } else {
      $('#' + errorPrefix + 'inquiry_err_msg').text('');
    }

    // 送信直前にフォームを有効化（値を送信するため）
     $('form').find('input, textarea').prop('disabled', false);

    if (!is_error) {
      executeRecaptcha(currentForm[0], formType);
    } else {
      // エラーがある場合は送信中フラグをリセット
      isSubmitting = false;
    }
  });

  // 電話番号のハイフン自動削除
  $('input[name="tel_num"]').blur(function () {
    let tel_number = $(this).val().replaceAll("-", "");
    $(this).val(tel_number);
  });
});
