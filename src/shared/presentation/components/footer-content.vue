<script>
export default {
  name: "footer-content"
}
</script>

<template>
  <div class="footer-content">
    <p>&copy; {{$t('derechos')}}</p>
    <div class="social-links">
      <a href="https://www.facebook.com/" target="_blank" class="social-icon">Facebook</a>
      <a href="https://x.com/" target="_blank" class="social-icon">Twitter</a>
      <a href="https://instagram.com" target="_blank" class="social-icon">Instagram</a>
    </div>
  </div>

</template>

<style scoped>

.footer-content{
  align-content: center;
  background: #1b1a1a;
  border-radius: 20px;
  height: 100px;
}
.social-links{
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
}
</style>