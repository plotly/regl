var SHA256_KEY = /^[0-9a-f]{64}$/

module.exports = function isSha256Key (key) {
  return SHA256_KEY.test(key)
}
