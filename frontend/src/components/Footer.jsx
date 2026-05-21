import React from "react";

export default function Footer() {
  return (
    <footer className="border-top bg-light mt-3">
      <div className="container py-2">
        <div className="row g-2 align-items-center">

          {/* Thông tin */}
          <div className="col-md-6">
            <div className="small text-secondary">
              <div><strong>Họ tên: Trương Đỉnh Đạt</strong> {/* TODO */}</div>
              <div><strong>Email: truongdat@gmail.com</strong> {/* TODO */}</div>
              <div><strong>Điện thoại: 0393806942</strong> {/* TODO */}</div>
            </div>
          </div>

          {/* Map nhỏ */}
          <div className="col-md-6">
            <div style={{ height: "100px" }}>
              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=Ho%20Chi%20Minh%20City&output=embed"
                loading="lazy"
                style={{ border: 0, width: "100%", height: "100%" }}
              />
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="text-center small text-secondary mt-2">
          © {new Date().getFullYear()} {/* TODO: tên bạn */}
        </div>
      </div>
    </footer>
  );
}