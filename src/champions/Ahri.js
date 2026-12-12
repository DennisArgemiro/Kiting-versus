/**
 * Ahri — Modelado pelo Champion Engine
 * 2026-11-06T18:43:05.178Z
 */
export const Ahri = {
  alias: "Ahri",
  name: "Ahri",
  title: "",
  roles: [],
  icon: "./assets/champions/Ahri.png",
  model: {
    archetype: "staff",
    palette: ["#e8e2f0","#e0518a","#9c7fb5"],
    height: 180,
    radius: 65,
    icon: "./assets/champions/Ahri.png",
    showWeapon: true,
    partsTransform: {
  "root": {
    "position": [
      0,
      0,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true
  },
  "body": {
    "position": [
      0,
      0,
      0
    ],
    "rotation": [
      0,
      0.027208640747255455,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true
  },
  "legL": {
    "position": [
      -15.498858668419441,
      90,
      0.46269213097727224
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true
  },
  "legR": {
    "position": [
      17.899547100016676,
      89.60540219043789,
      -0.39735653823298545
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true
  },
  "torso": {
    "position": [
      0,
      84.6,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true
  },
  "head": {
    "position": [
      0,
      64.88800928772366,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true
  },
  "armL": {
    "position": [
      -30.54007302846435,
      62.99999999999999,
      1.2916388563687118
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true
  },
  "armR": {
    "position": [
      30.866831301974386,
      62.99999999999999,
      -1.2827460132979955
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true
  },
  "weapon": {
    "position": [
      0.8967978228573956,
      -85.19519749435099,
      -32.95190367739634
    ],
    "rotation": [
      0.7811561742459585,
      0.007890416837926649,
      0.01916352998180572
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true
  }
},
  },
  // Modelo completo pronto para renderizar (o jogo usa isso se existir)
  modelData: {
  "parts": {
    "body": {
      "name": "body",
      "position": [
        0,
        0,
        0
      ],
      "rotation": [
        0,
        0.027208640747255455,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            1,
            0
          ],
          "rotation": [
            -1.5707963267948966,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CircleGeometry",
            "parameters": {
              "radius": 71.5,
              "segments": 32,
              "thetaStart": 0,
              "thetaLength": 6.283185307179586
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#1a2330",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": true,
            "opacity": 0.6
          }
        },
        {
          "name": "",
          "position": [
            0,
            1,
            75
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 8,
              "height": 6,
              "depth": 40,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshBasicMaterial",
            "color": "#4ea1ff",
            "emissive": null,
            "emissiveIntensity": 0,
            "metalness": 0,
            "roughness": 1,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "legL",
          "position": [
            -15.498858668419441,
            90,
            0.46269213097727224
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -21,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 42,
                  "depth": 24,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#4c3d5a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -58,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 19,
                  "height": 40,
                  "depth": 21,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#4c3d5a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -74,
                4
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 12,
                  "depth": 32,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "legR",
          "position": [
            17.899547100016676,
            89.60540219043789,
            -0.39735653823298545
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -21,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 42,
                  "depth": 24,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#4c3d5a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -58,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 19,
                  "height": 40,
                  "depth": 21,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#4c3d5a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -74,
                4
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 22,
                  "height": 12,
                  "depth": 32,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "torso",
          "position": [
            0,
            84.6,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                4,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 40,
                  "height": 22,
                  "depth": 26,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#4c3d5a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                38,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 46,
                  "height": 50,
                  "depth": 28,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                60,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 58,
                  "height": 11,
                  "depth": 26,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 42,
                  "height": 10,
                  "depth": 28,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "head",
              "position": [
                0,
                64.88800928772366,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    2,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 6,
                      "depth": 12,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#e8c5a0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.1,
                    "roughness": 0.7,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    18,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 25,
                      "height": 22,
                      "depth": 23,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#e8c5a0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.1,
                    "roughness": 0.7,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    27,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 27,
                      "height": 8,
                      "depth": 25,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#e0518a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.1,
                    "roughness": 0.7,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            },
            {
              "name": "armL",
              "position": [
                -30.54007302846435,
                62.99999999999999,
                1.2916388563687118
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    -16,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 14,
                      "height": 32,
                      "depth": 16,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#e8e2f0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.1,
                    "roughness": 0.7,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -44,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 30,
                      "depth": 14,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#e8c5a0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.1,
                    "roughness": 0.7,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            },
            {
              "name": "armR",
              "position": [
                30.866831301974386,
                62.99999999999999,
                -1.2827460132979955
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    -16,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 14,
                      "height": 32,
                      "depth": 16,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#e8e2f0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.1,
                    "roughness": 0.7,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -44,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 12,
                      "height": 30,
                      "depth": 14,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#e8c5a0",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.1,
                    "roughness": 0.7,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "weapon",
                  "position": [
                    0.8967978228573956,
                    -85.19519749435099,
                    -32.95190367739634
                  ],
                  "rotation": [
                    0.7811561742459585,
                    0.007890416837926649,
                    0.01916352998180572
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [
                    {
                      "name": "",
                      "position": [
                        0,
                        50,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "CylinderGeometry",
                        "parameters": {
                          "radiusTop": 1.5,
                          "radiusBottom": 1.5,
                          "height": 100,
                          "radialSegments": 8,
                          "heightSegments": 1,
                          "thetaStart": 0,
                          "thetaLength": 6.283185307179586
                        }
                      },
                      "material": {
                        "type": "MeshStandardMaterial",
                        "color": "#4c3d5a",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0.1,
                        "roughness": 0.7,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        0,
                        103,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "OctahedronGeometry",
                        "parameters": {
                          "radius": 6,
                          "detail": 1
                        }
                      },
                      "material": {
                        "type": "MeshStandardMaterial",
                        "color": "#7b2cbf",
                        "emissive": "#7b2cbf",
                        "emissiveIntensity": 0.3,
                        "metalness": 0.2,
                        "roughness": 0.3,
                        "transparent": false,
                        "opacity": 1
                      }
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "torso": {
      "name": "torso",
      "position": [
        0,
        84.6,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            4,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 40,
              "height": 22,
              "depth": 26,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#4c3d5a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            38,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 46,
              "height": 50,
              "depth": 28,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            60,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 58,
              "height": 11,
              "depth": 26,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 42,
              "height": 10,
              "depth": 28,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "head",
          "position": [
            0,
            64.88800928772366,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                2,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 6,
                  "depth": 12,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e8c5a0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                18,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 25,
                  "height": 22,
                  "depth": 23,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e8c5a0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                27,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 27,
                  "height": 8,
                  "depth": 25,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e0518a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "armL",
          "position": [
            -30.54007302846435,
            62.99999999999999,
            1.2916388563687118
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 14,
                  "height": 32,
                  "depth": 16,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -44,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 30,
                  "depth": 14,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e8c5a0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        },
        {
          "name": "armR",
          "position": [
            30.866831301974386,
            62.99999999999999,
            -1.2827460132979955
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                -16,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 14,
                  "height": 32,
                  "depth": 16,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e8e2f0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                -44,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 12,
                  "height": 30,
                  "depth": 14,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#e8c5a0",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "weapon",
              "position": [
                0.8967978228573956,
                -85.19519749435099,
                -32.95190367739634
              ],
              "rotation": [
                0.7811561742459585,
                0.007890416837926649,
                0.01916352998180572
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    50,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "CylinderGeometry",
                    "parameters": {
                      "radiusTop": 1.5,
                      "radiusBottom": 1.5,
                      "height": 100,
                      "radialSegments": 8,
                      "heightSegments": 1,
                      "thetaStart": 0,
                      "thetaLength": 6.283185307179586
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#4c3d5a",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.1,
                    "roughness": 0.7,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    103,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "OctahedronGeometry",
                    "parameters": {
                      "radius": 6,
                      "detail": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#7b2cbf",
                    "emissive": "#7b2cbf",
                    "emissiveIntensity": 0.3,
                    "metalness": 0.2,
                    "roughness": 0.3,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    "head": {
      "name": "head",
      "position": [
        0,
        64.88800928772366,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            2,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 6,
              "depth": 12,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e8c5a0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            18,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 25,
              "height": 22,
              "depth": 23,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e8c5a0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            27,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 27,
              "height": 8,
              "depth": 25,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armL": {
      "name": "armL",
      "position": [
        -30.54007302846435,
        62.99999999999999,
        1.2916388563687118
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e8c5a0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "armR": {
      "name": "armR",
      "position": [
        30.866831301974386,
        62.99999999999999,
        -1.2827460132979955
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -16,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 14,
              "height": 32,
              "depth": 16,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e8e2f0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -44,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 12,
              "height": 30,
              "depth": 14,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e8c5a0",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "weapon",
          "position": [
            0.8967978228573956,
            -85.19519749435099,
            -32.95190367739634
          ],
          "rotation": [
            0.7811561742459585,
            0.007890416837926649,
            0.01916352998180572
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                50,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "CylinderGeometry",
                "parameters": {
                  "radiusTop": 1.5,
                  "radiusBottom": 1.5,
                  "height": 100,
                  "radialSegments": 8,
                  "heightSegments": 1,
                  "thetaStart": 0,
                  "thetaLength": 6.283185307179586
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#4c3d5a",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.1,
                "roughness": 0.7,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                0,
                103,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "OctahedronGeometry",
                "parameters": {
                  "radius": 6,
                  "detail": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#7b2cbf",
                "emissive": "#7b2cbf",
                "emissiveIntensity": 0.3,
                "metalness": 0.2,
                "roughness": 0.3,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
        }
      ]
    },
    "legL": {
      "name": "legL",
      "position": [
        -15.498858668419441,
        90,
        0.46269213097727224
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#4c3d5a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#4c3d5a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "legR": {
      "name": "legR",
      "position": [
        17.899547100016676,
        89.60540219043789,
        -0.39735653823298545
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            -21,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 42,
              "depth": 24,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#4c3d5a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -58,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 19,
              "height": 40,
              "depth": 21,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#4c3d5a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            -74,
            4
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "BoxGeometry",
            "parameters": {
              "width": 22,
              "height": 12,
              "depth": 32,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#e0518a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    },
    "weapon": {
      "name": "weapon",
      "position": [
        0.8967978228573956,
        -85.19519749435099,
        -32.95190367739634
      ],
      "rotation": [
        0.7811561742459585,
        0.007890416837926649,
        0.01916352998180572
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "",
          "position": [
            0,
            50,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "CylinderGeometry",
            "parameters": {
              "radiusTop": 1.5,
              "radiusBottom": 1.5,
              "height": 100,
              "radialSegments": 8,
              "heightSegments": 1,
              "thetaStart": 0,
              "thetaLength": 6.283185307179586
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#4c3d5a",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.1,
            "roughness": 0.7,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
          "position": [
            0,
            103,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [],
          "geometry": {
            "type": "OctahedronGeometry",
            "parameters": {
              "radius": 6,
              "detail": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#7b2cbf",
            "emissive": "#7b2cbf",
            "emissiveIntensity": 0.3,
            "metalness": 0.2,
            "roughness": 0.3,
            "transparent": false,
            "opacity": 1
          }
        }
      ]
    }
  },
  "root": {
    "name": "root",
    "position": [
      0,
      0,
      0
    ],
    "rotation": [
      0,
      0,
      0
    ],
    "scale": [
      1,
      1,
      1
    ],
    "visible": true,
    "children": [
      {
        "name": "body",
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0.027208640747255455,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              1,
              0
            ],
            "rotation": [
              -1.5707963267948966,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CircleGeometry",
              "parameters": {
                "radius": 71.5,
                "segments": 32,
                "thetaStart": 0,
                "thetaLength": 6.283185307179586
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#1a2330",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": true,
              "opacity": 0.6
            }
          },
          {
            "name": "",
            "position": [
              0,
              1,
              75
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 8,
                "height": 6,
                "depth": 40,
                "widthSegments": 1,
                "heightSegments": 1,
                "depthSegments": 1
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#4ea1ff",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "legL",
            "position": [
              -15.498858668419441,
              90,
              0.46269213097727224
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -21,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 42,
                    "depth": 24,
                    "widthSegments": 1,
                    "heightSegments": 1,
                    "depthSegments": 1
                  }
                },
                "material": {
                  "type": "MeshStandardMaterial",
                  "color": "#4c3d5a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0.1,
                  "roughness": 0.7,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -58,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 19,
                    "height": 40,
                    "depth": 21,
                    "widthSegments": 1,
                    "heightSegments": 1,
                    "depthSegments": 1
                  }
                },
                "material": {
                  "type": "MeshStandardMaterial",
                  "color": "#4c3d5a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0.1,
                  "roughness": 0.7,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -74,
                  4
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 12,
                    "depth": 32,
                    "widthSegments": 1,
                    "heightSegments": 1,
                    "depthSegments": 1
                  }
                },
                "material": {
                  "type": "MeshStandardMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0.1,
                  "roughness": 0.7,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          },
          {
            "name": "legR",
            "position": [
              17.899547100016676,
              89.60540219043789,
              -0.39735653823298545
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -21,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 42,
                    "depth": 24,
                    "widthSegments": 1,
                    "heightSegments": 1,
                    "depthSegments": 1
                  }
                },
                "material": {
                  "type": "MeshStandardMaterial",
                  "color": "#4c3d5a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0.1,
                  "roughness": 0.7,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -58,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 19,
                    "height": 40,
                    "depth": 21,
                    "widthSegments": 1,
                    "heightSegments": 1,
                    "depthSegments": 1
                  }
                },
                "material": {
                  "type": "MeshStandardMaterial",
                  "color": "#4c3d5a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0.1,
                  "roughness": 0.7,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -74,
                  4
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 12,
                    "depth": 32,
                    "widthSegments": 1,
                    "heightSegments": 1,
                    "depthSegments": 1
                  }
                },
                "material": {
                  "type": "MeshStandardMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0.1,
                  "roughness": 0.7,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          },
          {
            "name": "torso",
            "position": [
              0,
              84.6,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  4,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 40,
                    "height": 22,
                    "depth": 26,
                    "widthSegments": 1,
                    "heightSegments": 1,
                    "depthSegments": 1
                  }
                },
                "material": {
                  "type": "MeshStandardMaterial",
                  "color": "#4c3d5a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0.1,
                  "roughness": 0.7,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  38,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 46,
                    "height": 50,
                    "depth": 28,
                    "widthSegments": 1,
                    "heightSegments": 1,
                    "depthSegments": 1
                  }
                },
                "material": {
                  "type": "MeshStandardMaterial",
                  "color": "#e8e2f0",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0.1,
                  "roughness": 0.7,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  60,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 58,
                    "height": 11,
                    "depth": 26,
                    "widthSegments": 1,
                    "heightSegments": 1,
                    "depthSegments": 1
                  }
                },
                "material": {
                  "type": "MeshStandardMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0.1,
                  "roughness": 0.7,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  16,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 42,
                    "height": 10,
                    "depth": 28,
                    "widthSegments": 1,
                    "heightSegments": 1,
                    "depthSegments": 1
                  }
                },
                "material": {
                  "type": "MeshStandardMaterial",
                  "color": "#e0518a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0.1,
                  "roughness": 0.7,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "head",
                "position": [
                  0,
                  64.88800928772366,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      2,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 6,
                        "depth": 12,
                        "widthSegments": 1,
                        "heightSegments": 1,
                        "depthSegments": 1
                      }
                    },
                    "material": {
                      "type": "MeshStandardMaterial",
                      "color": "#e8c5a0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0.1,
                      "roughness": 0.7,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      18,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 25,
                        "height": 22,
                        "depth": 23,
                        "widthSegments": 1,
                        "heightSegments": 1,
                        "depthSegments": 1
                      }
                    },
                    "material": {
                      "type": "MeshStandardMaterial",
                      "color": "#e8c5a0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0.1,
                      "roughness": 0.7,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      27,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 27,
                        "height": 8,
                        "depth": 25,
                        "widthSegments": 1,
                        "heightSegments": 1,
                        "depthSegments": 1
                      }
                    },
                    "material": {
                      "type": "MeshStandardMaterial",
                      "color": "#e0518a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0.1,
                      "roughness": 0.7,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              },
              {
                "name": "armL",
                "position": [
                  -30.54007302846435,
                  62.99999999999999,
                  1.2916388563687118
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      -16,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 14,
                        "height": 32,
                        "depth": 16,
                        "widthSegments": 1,
                        "heightSegments": 1,
                        "depthSegments": 1
                      }
                    },
                    "material": {
                      "type": "MeshStandardMaterial",
                      "color": "#e8e2f0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0.1,
                      "roughness": 0.7,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -44,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 30,
                        "depth": 14,
                        "widthSegments": 1,
                        "heightSegments": 1,
                        "depthSegments": 1
                      }
                    },
                    "material": {
                      "type": "MeshStandardMaterial",
                      "color": "#e8c5a0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0.1,
                      "roughness": 0.7,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              },
              {
                "name": "armR",
                "position": [
                  30.866831301974386,
                  62.99999999999999,
                  -1.2827460132979955
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      -16,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 14,
                        "height": 32,
                        "depth": 16,
                        "widthSegments": 1,
                        "heightSegments": 1,
                        "depthSegments": 1
                      }
                    },
                    "material": {
                      "type": "MeshStandardMaterial",
                      "color": "#e8e2f0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0.1,
                      "roughness": 0.7,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -44,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 30,
                        "depth": 14,
                        "widthSegments": 1,
                        "heightSegments": 1,
                        "depthSegments": 1
                      }
                    },
                    "material": {
                      "type": "MeshStandardMaterial",
                      "color": "#e8c5a0",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0.1,
                      "roughness": 0.7,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "weapon",
                    "position": [
                      0.8967978228573956,
                      -85.19519749435099,
                      -32.95190367739634
                    ],
                    "rotation": [
                      0.7811561742459585,
                      0.007890416837926649,
                      0.01916352998180572
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [
                      {
                        "name": "",
                        "position": [
                          0,
                          50,
                          0
                        ],
                        "rotation": [
                          0,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "CylinderGeometry",
                          "parameters": {
                            "radiusTop": 1.5,
                            "radiusBottom": 1.5,
                            "height": 100,
                            "radialSegments": 8,
                            "heightSegments": 1,
                            "thetaStart": 0,
                            "thetaLength": 6.283185307179586
                          }
                        },
                        "material": {
                          "type": "MeshStandardMaterial",
                          "color": "#4c3d5a",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0.1,
                          "roughness": 0.7,
                          "transparent": false,
                          "opacity": 1
                        }
                      },
                      {
                        "name": "",
                        "position": [
                          0,
                          103,
                          0
                        ],
                        "rotation": [
                          0,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "OctahedronGeometry",
                          "parameters": {
                            "radius": 6,
                            "detail": 1
                          }
                        },
                        "material": {
                          "type": "MeshStandardMaterial",
                          "color": "#7b2cbf",
                          "emissive": "#7b2cbf",
                          "emissiveIntensity": 0.3,
                          "metalness": 0.2,
                          "roughness": 0.3,
                          "transparent": false,
                          "opacity": 1
                        }
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
},
  // Animações customizadas (keyframes)
  animations: {
  "idle": {
    "duration": 2,
    "loop": true,
    "keys": {
      "body": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0.8,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            -0.8,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "torso": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0.02
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "head": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.75": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0.15,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            -0.1,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.05
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.05
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "weapon": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "2.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      }
    }
  },
  "walk": {
    "duration": 1,
    "loop": true,
    "keys": {
      "body": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.25": {
          "position": [
            0,
            1.5,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.75": {
          "position": [
            0,
            1.5,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "torso": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0.04
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            -0.04
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0.04
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "head": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0.1,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.8,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.6,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.8,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.6,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.8,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.6,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.25": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.75": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.25": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.75": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.55,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "weapon": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      }
    }
  },
  "attack": {
    "duration": 0.6,
    "loop": false,
    "keys": {
      "body": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            -1,
            0
          ],
          "rotation": [
            0.1,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "torso": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.20": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            -0.7,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.40": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "head": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.20": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0.2,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.5,
            0.2,
            -0.2
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.15": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -1.6,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.2,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.2,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.2,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "weapon": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.15": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.2,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.30": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.1,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.60": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      }
    }
  },
  "death": {
    "duration": 1.5,
    "loop": false,
    "keys": {
      "body": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "0.50": {
          "position": [
            0,
            -5,
            0
          ],
          "rotation": [
            0.5,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.00": {
          "position": [
            0,
            -15,
            0
          ],
          "rotation": [
            1.3,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            -20,
            0
          ],
          "rotation": [
            1.57,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "torso": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            1.57,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "head": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.5,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            -0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -1.2,
            0,
            -0.5
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "armR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.1,
            0,
            0.1
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -1.2,
            0,
            0.5
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legL": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.5,
            0,
            0.3
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "legR": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.02,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            -0.5,
            0,
            -0.3
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      },
      "weapon": {
        "0.00": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        },
        "1.50": {
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ]
        }
      }
    }
  }
},
  stats: {
    health: 550,
    healthRegen: 4,
    armor: 20,
    magicResistance: 30,
    attackDamage: 55,
    attackRange: 525,
    attackSpeed: 0.625,
    attackCastTime: 0.2,
    attackPeriod: 1,
    movementSpeed: 330,
    visionRange: 900,
    isMelee: false,
    projectileSpeed: 1800,
  },
  spells: [
    {
      slot: "P",
      name: "Essence Theft",
      shape: "self",
      castTime: 0,
      speed: null,
      range: null,
      targeting: "Passive",
      projectile: false,
      damageType: null,
      damage: undefined,
      width: undefined,
      length: undefined,
      radius: undefined,
      cooldown: undefined,
      cost: undefined,
    },
    {
      slot: "Q",
      name: "Orb of Deception",
      shape: "linear",
      castTime: 0.25,
      speed: 1600,
      range: 880,
      targeting: "Direction",
      projectile: true,
      damageType: "MAGIC_DAMAGE",
      damage: undefined,
      width: 80,
      length: 880,
      radius: undefined,
      cooldown: undefined,
      cost: undefined,
    },
    {
      slot: "W",
      name: "Fox-Fire",
      shape: "self",
      castTime: 0.25,
      speed: null,
      range: 550,
      targeting: "Self",
      projectile: false,
      damageType: "MAGIC_DAMAGE",
      damage: undefined,
      width: undefined,
      length: undefined,
      radius: undefined,
      cooldown: undefined,
      cost: undefined,
    },
    {
      slot: "E",
      name: "Charm",
      shape: "linear",
      castTime: 0.25,
      speed: 1200,
      range: 975,
      targeting: "Direction",
      projectile: true,
      damageType: "MAGIC_DAMAGE",
      damage: undefined,
      width: 60,
      length: 975,
      radius: undefined,
      cooldown: undefined,
      cost: undefined,
    },
    {
      slot: "R",
      name: "Spirit Rush",
      shape: "self",
      castTime: 0,
      speed: null,
      range: 450,
      targeting: "Location",
      projectile: false,
      damageType: "MAGIC_DAMAGE",
      damage: undefined,
      width: undefined,
      length: undefined,
      radius: undefined,
      cooldown: undefined,
      cost: undefined,
    }  ]
};