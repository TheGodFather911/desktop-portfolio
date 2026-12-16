#![no_std]

// Semi-implicit spring integration. The host subdivides longer frames so the
// integration is stable and can change targets without discarding velocity.
#[no_mangle]
pub extern "C" fn velocity(position: f64, speed: f64, target: f64, seconds: f64) -> f64 {
    speed + ((target - position) * 315.0 - speed * 25.0) * seconds
}

#[no_mangle]
pub extern "C" fn stretch(speed: f64) -> f64 {
    (speed.abs() * 0.027).min(21.0)
}

#[panic_handler]
fn panic(_: &core::panic::PanicInfo<'_>) -> ! {
    loop {}
}
