import { Carousel } from 'antd';
import { useEffect, useState } from 'react';
import { getCoupons } from '../api/functions';

const DEFAULT_COUPONS = [
  { coupon_val: 'Java House KES 500 voucher' },
  { coupon_val: 'Naivas KES 300 shopping voucher' },
  { coupon_val: 'Carrefour Kenya KES 400 voucher' },
  { coupon_val: 'Artcaffe KES 600 meal voucher' },
];

const Store = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    getCoupons()
      .then((response) => {
        if (Array.isArray(response) && response.length > 0) {
          setData(response.map((c) => ({
            coupon_val: c.label || c.coupon_val || c,
          })));
        }
      })
      .catch(console.error);
  }, []);

  const coupons = data.length > 0 ? data : DEFAULT_COUPONS;

  return (
    <div style={{ marginTop: 24 }}>
      <Carousel autoplay className="lf-coupon-carousel">
        {coupons.map((item, i) => (
          <div key={i}>
            <div className="lf-coupon-slide lf-coupon-slide-alt">
              <h3>{item.coupon_val || item}</h3>
              <p>Available now · Redeem at partner outlets in Kenya</p>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Store;
