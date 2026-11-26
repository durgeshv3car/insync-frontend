import PasswordForm from '@/components/authentication/PasswordForm'
import Image from 'next/image'
import React from 'react'

const page = ({params}) => {
  const { token } = params;
  return (
     <main className="auth-creative-wrapper">
      <div className="auth-creative-inner">
        <div className="creative-card-wrapper">
          <div className=''>
            <div className="row flex-1 g-0">
              {/* Left Side - 70% White Background with Image */}
              <div className="col-lg-7 d-md-block d-sm-none order-0 order-lg-0">
                <div className="d-flex align-items-center justify-content-center p-5">
                  <Image
                    width={800}
                    height={399}
                    src="/images/dashboard_logo1.png"

                    alt="img"
                    className="img-fluid"
                  />
                </div>
              </div>

              {/* Right Side - 30% with Password Form */}
              <div
                className="col-lg-5 col-12 order-1 position-relative d-flex align-items-center justify-content-center"
                style={{
                  backgroundColor: "var(--page-bg)",
                  minHeight: "100vh",
                  padding: "40px 20px",
                  transition: "background-color 0.25s ease",
                }}
              >
                <div style={{ width: "100%", maxWidth: "380px", margin: "auto" }}>
                  {/* Logo positioned at top center */}
                  <div className="text-center pb-3">
                    <img
                      src="/images/login_logo.png"
                      alt="logo"
                      className="img-fluid app-auth-logo"
                      style={{
                        width: "160px",
                        filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.08))",
                      }}
                    />
                  </div>

                  {/* Password Form */}
                  <div className="creative-card-body card-body p-0">
                    <PasswordForm token={token} path={"/authentication/login/creative"} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default page