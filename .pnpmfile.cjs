// ikonate lists its SVG build-script tooling as runtime deps; neuroglancer only imports its .svg files.
function readPackage(pkg) {
  if (pkg.name === 'ikonate') {
    delete pkg.dependencies.jsdom;
    delete pkg.dependencies.pretty;
    delete pkg.dependencies.xmldom;
  }
  return pkg;
}
module.exports = { hooks: { readPackage } };
