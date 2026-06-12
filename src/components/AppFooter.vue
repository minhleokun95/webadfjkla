<template>
  <footer class="footer">
    <div class="footer-inner">
      <!-- Brand -->
      <div class="footer-brand">
        <div style="margin-bottom:16px;">
          <img
            src="https://dethitracnghiem.vn/wp-content/uploads/2024/08/cropped-logo-itracnghiem.png"
            alt="Trắc Nghiệm"
            style="height:72px;object-fit:contain;"
            @error="logoFailed = true"
          />
          <div v-if="logoFailed" class="logo-text" style="margin-bottom:0;">
            <span class="rainbow">🌈</span><span>Trắc Nghiệm</span>
          </div>
        </div>
        <p>
          <strong>Đề Thi Trắc Nghiệm</strong> là website được xây dựng và phát triển bởi đội
          ngũ có chuyên môn của các ngành nghề. Nhằm mục đích giúp các bạn HSSV có những
          kiến thức sâu rộng hơn.
        </p>
      </div>

      <!-- Về chúng tôi -->
      <div class="footer-col">
        <h4>Về Chúng Tôi</h4>
        <ul>
          <li><a href="#">Giới Thiệu</a></li>
          <li><a href="#">Liên Hệ</a></li>
        </ul>
        <h4 style="margin-top:28px;">Tuyển Dụng</h4>
        <ul>
          <li><a href="#">Tuyển dụng CTV Content</a></li>
        </ul>
      </div>

      <!-- Chính sách -->
      <div class="footer-col">
        <h4>Chính Sách</h4>
        <ul>
          <li><a href="#">Chính Sách Quyền Riêng Tư</a></li>
          <li><a href="#">Điều Khoản Dịch Vụ</a></li>
          <li><a href="#">Chính Sách Bảo Mật</a></li>
          <li><a href="#">Bảo Mật Thông Tin</a></li>
        </ul>
        <div class="dmca-badge" style="margin-top:24px;">
          <img
            src="https://images.dmca.com/Badges/dmca_protected_sml_120m.png"
            alt="DMCA Protected"
            style="height:40px;"
            @error="dmcaFailed = true"
          />
          <div v-if="dmcaFailed" class="dmca-box">
            <i class="fa fa-shield-alt"></i> DMCA PROTECTED
          </div>
        </div>
      </div>

      <!-- Dịch vụ -->
      <div class="footer-col">
        <h4>Dịch Vụ</h4>
        <ul>
          <li><a href="#">Dịch vụ cung cấp khóa học Online</a></li>
          <li><a href="#">Dịch vụ cung cấp đề thi trắc nghiệm</a></li>
          <li><a href="#">SEO</a></li>
        </ul>
        <h4 style="margin-top:28px;">Mạng Xã Hội</h4>
        <div class="footer-social">
          <a href="#" class="s-fb"><i class="fab fa-facebook-f"></i></a>
          <a href="#" class="s-tw"><i class="fab fa-twitter"></i></a>
          <a href="#" class="s-yt"><i class="fab fa-youtube"></i></a>
          <a href="#" class="s-tb"><i class="fab fa-tumblr"></i></a>
          <a href="#" class="s-pt"><i class="fab fa-pinterest-p"></i></a>
          <a href="#" class="s-wp"><i class="fab fa-wordpress"></i></a>
          <a href="#" class="s-li"><i class="fab fa-linkedin-in"></i></a>
          <a href="#" class="s-ig"><i class="fab fa-instagram"></i></a>
          <a href="#" class="s-vk"><i class="fab fa-vk"></i></a>
        </div>
      </div>
    </div>

    <!-- Map row -->
    <div class="footer-map-row">
      <div class="footer-contact-map">
        <ul class="footer-contacts">
          <li>
            <i class="fa fa-phone"></i>
            <div><strong>Hotline:</strong> 0963 722 739</div>
          </li>
          <li>
            <i class="fa fa-envelope"></i>
            <div><strong>Gmail:</strong> dethitracnghiemviet@gmail.com</div>
          </li>
          <li>
            <i class="fa fa-map-marker-alt"></i>
            <div><strong>Địa Chỉ:</strong> Lầu 2 – 25 đường số 7 KDC Cityland Parkhills, Phường 10 Quận Gò Vấp</div>
          </li>
          <li>
            <i class="fa fa-clock"></i>
            <div><strong>Thời gian làm Việc:</strong> 8:00 – 17:00 từ Thứ Hai đến Thứ Bảy - CN từ 8:00 – 16:00</div>
          </li>
        </ul>
        <div class="map-wrap">
          <a
            class="map-open"
            href="https://www.google.com/maps?q=25+đường+số+7+Cityland+Parkhills+Gò+Vấp"
            target="_blank"
            rel="noreferrer noopener"
          >
            <i class="fa fa-map-marker-alt"></i> Open in Maps
          </a>
          <iframe
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.4!2d106.6777!3d10.8411!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDUwJzI4LjAiTiAxMDbCsDQwJzM5LjciRQ!5e0!3m2!1svi!2s!4v1234567890"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </div>
    <div class="footer-bottom">@ Dự án được quản lý và phát triển bởi Cao Gia Group</div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
const logoFailed = ref(false)
const dmcaFailed = ref(false)
</script>
