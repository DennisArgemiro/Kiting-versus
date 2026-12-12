/**
 * Carry — Modelado pelo Champion Engine
 * 2026-11-06T19:21:20.486Z
 */
export const Carry = {
  alias: "Carry",
  name: "Carry",
  title: "",
  roles: [],
  icon: "./assets/champions/Ezreal.png",
  model: {
    archetype: "gauntlet",
    palette: ["#2f6fd0","#f2c14e","#1b3f7a"],
    height: 180,
    radius: 65,
    icon: "./assets/champions/Ezreal.png",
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
      -1.238618614330477,
      0.8027999999821215,
      0
    ],
    "rotation": [
      0,
      0.025588452010942543,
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
      -18,
      84,
      0
    ],
    "rotation": [
      -0.004641014841102332,
      -0.0009447950130506227,
      0.006771956985650998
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
      18,
      84,
      0
    ],
    "rotation": [
      -0.014179956782989098,
      -0.0009424976347183128,
      -0.0072536376384072215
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
      80.6499748607468,
      0
    ],
    "rotation": [
      0,
      0,
      0.02127999999999993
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
      64.95596713369895,
      0
    ],
    "rotation": [
      0,
      0.023400000000000087,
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
      -30,
      63.019987673438976,
      0
    ],
    "rotation": [
      -0.010830299101722713,
      -0.01537420754153671,
      -0.18980376803139054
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
      30,
      65.07411145998412,
      0
    ],
    "rotation": [
      -0.007835655946357952,
      0.004950080586388711,
      0.09212733087503328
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
      0.2693253680572738,
      -36.39755151499185,
      0.27265554430312733
    ],
    "rotation": [
      0.0013651152012294826,
      -0.00017947116109318835,
      3.133352748948583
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
        -1.238618614330477,
        0.8027999999821215,
        0
      ],
      "rotation": [
        0,
        0.025588452010942543,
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
            -18,
            84,
            0
          ],
          "rotation": [
            -0.004641014841102332,
            -0.0009447950130506227,
            0.006771956985650998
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
                "color": "#081b3a",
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
                "color": "#081b3a",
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
                "color": "#f2c14e",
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
            18,
            84,
            0
          ],
          "rotation": [
            -0.014179956782989098,
            -0.0009424976347183128,
            -0.0072536376384072215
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
                "color": "#081b3a",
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
                "color": "#081b3a",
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
                "color": "#f2c14e",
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
            80.6499748607468,
            0
          ],
          "rotation": [
            0,
            0,
            0.02127999999999993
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
                "color": "#081b3a",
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
                "color": "#2f6fd0",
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
                "color": "#f2c14e",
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
                "color": "#f2c14e",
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
                64.95596713369895,
                0
              ],
              "rotation": [
                0,
                0.023400000000000087,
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
                    "color": "#f2c14e",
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
                -30,
                63.019987673438976,
                0
              ],
              "rotation": [
                -0.010830299101722713,
                -0.01537420754153671,
                -0.18980376803139054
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
                    "color": "#2f6fd0",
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
                30,
                65.07411145998412,
                0
              ],
              "rotation": [
                -0.007835655946357952,
                0.004950080586388711,
                0.09212733087503328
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
                    "color": "#2f6fd0",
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
                    0.2693253680572738,
                    -36.39755151499185,
                    0.27265554430312733
                  ],
                  "rotation": [
                    0.0013651152012294826,
                    -0.00017947116109318835,
                    3.133352748948583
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
                        15,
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
                          "width": 18,
                          "height": 30,
                          "depth": 16,
                          "widthSegments": 1,
                          "heightSegments": 1,
                          "depthSegments": 1
                        }
                      },
                      "material": {
                        "type": "MeshStandardMaterial",
                        "color": "#6b7a8f",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0.8,
                        "roughness": 0.2,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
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
                          "name": "",
                          "position": [
                            -6,
                            35,
                            8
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
                              "width": 3,
                              "height": 20,
                              "depth": 3,
                              "widthSegments": 1,
                              "heightSegments": 1,
                              "depthSegments": 1
                            }
                          },
                          "material": {
                            "type": "MeshStandardMaterial",
                            "color": "#6b7a8f",
                            "emissive": "#000000",
                            "emissiveIntensity": 1,
                            "metalness": 0.8,
                            "roughness": 0.2,
                            "transparent": false,
                            "opacity": 1
                          }
                        },
                        {
                          "name": "",
                          "position": [
                            -2,
                            35,
                            8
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
                              "width": 3,
                              "height": 20,
                              "depth": 3,
                              "widthSegments": 1,
                              "heightSegments": 1,
                              "depthSegments": 1
                            }
                          },
                          "material": {
                            "type": "MeshStandardMaterial",
                            "color": "#6b7a8f",
                            "emissive": "#000000",
                            "emissiveIntensity": 1,
                            "metalness": 0.8,
                            "roughness": 0.2,
                            "transparent": false,
                            "opacity": 1
                          }
                        },
                        {
                          "name": "",
                          "position": [
                            2,
                            35,
                            8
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
                              "width": 3,
                              "height": 20,
                              "depth": 3,
                              "widthSegments": 1,
                              "heightSegments": 1,
                              "depthSegments": 1
                            }
                          },
                          "material": {
                            "type": "MeshStandardMaterial",
                            "color": "#6b7a8f",
                            "emissive": "#000000",
                            "emissiveIntensity": 1,
                            "metalness": 0.8,
                            "roughness": 0.2,
                            "transparent": false,
                            "opacity": 1
                          }
                        },
                        {
                          "name": "",
                          "position": [
                            6,
                            35,
                            8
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
                              "width": 3,
                              "height": 20,
                              "depth": 3,
                              "widthSegments": 1,
                              "heightSegments": 1,
                              "depthSegments": 1
                            }
                          },
                          "material": {
                            "type": "MeshStandardMaterial",
                            "color": "#6b7a8f",
                            "emissive": "#000000",
                            "emissiveIntensity": 1,
                            "metalness": 0.8,
                            "roughness": 0.2,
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
    },
    "torso": {
      "name": "torso",
      "position": [
        0,
        80.6499748607468,
        0
      ],
      "rotation": [
        0,
        0,
        0.02127999999999993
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
            "color": "#081b3a",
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
            "color": "#2f6fd0",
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
            "color": "#f2c14e",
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
            "color": "#f2c14e",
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
            64.95596713369895,
            0
          ],
          "rotation": [
            0,
            0.023400000000000087,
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
                "color": "#f2c14e",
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
            -30,
            63.019987673438976,
            0
          ],
          "rotation": [
            -0.010830299101722713,
            -0.01537420754153671,
            -0.18980376803139054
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
                "color": "#2f6fd0",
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
            30,
            65.07411145998412,
            0
          ],
          "rotation": [
            -0.007835655946357952,
            0.004950080586388711,
            0.09212733087503328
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
                "color": "#2f6fd0",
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
                0.2693253680572738,
                -36.39755151499185,
                0.27265554430312733
              ],
              "rotation": [
                0.0013651152012294826,
                -0.00017947116109318835,
                3.133352748948583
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
                    15,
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
                      "width": 18,
                      "height": 30,
                      "depth": 16,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#6b7a8f",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.8,
                    "roughness": 0.2,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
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
                      "name": "",
                      "position": [
                        -6,
                        35,
                        8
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
                          "width": 3,
                          "height": 20,
                          "depth": 3,
                          "widthSegments": 1,
                          "heightSegments": 1,
                          "depthSegments": 1
                        }
                      },
                      "material": {
                        "type": "MeshStandardMaterial",
                        "color": "#6b7a8f",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0.8,
                        "roughness": 0.2,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        -2,
                        35,
                        8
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
                          "width": 3,
                          "height": 20,
                          "depth": 3,
                          "widthSegments": 1,
                          "heightSegments": 1,
                          "depthSegments": 1
                        }
                      },
                      "material": {
                        "type": "MeshStandardMaterial",
                        "color": "#6b7a8f",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0.8,
                        "roughness": 0.2,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        2,
                        35,
                        8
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
                          "width": 3,
                          "height": 20,
                          "depth": 3,
                          "widthSegments": 1,
                          "heightSegments": 1,
                          "depthSegments": 1
                        }
                      },
                      "material": {
                        "type": "MeshStandardMaterial",
                        "color": "#6b7a8f",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0.8,
                        "roughness": 0.2,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        6,
                        35,
                        8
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
                          "width": 3,
                          "height": 20,
                          "depth": 3,
                          "widthSegments": 1,
                          "heightSegments": 1,
                          "depthSegments": 1
                        }
                      },
                      "material": {
                        "type": "MeshStandardMaterial",
                        "color": "#6b7a8f",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0.8,
                        "roughness": 0.2,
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
    "head": {
      "name": "head",
      "position": [
        0,
        64.95596713369895,
        0
      ],
      "rotation": [
        0,
        0.023400000000000087,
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
            "color": "#f2c14e",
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
        -30,
        63.019987673438976,
        0
      ],
      "rotation": [
        -0.010830299101722713,
        -0.01537420754153671,
        -0.18980376803139054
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
            "color": "#2f6fd0",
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
        30,
        65.07411145998412,
        0
      ],
      "rotation": [
        -0.007835655946357952,
        0.004950080586388711,
        0.09212733087503328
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
            "color": "#2f6fd0",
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
            0.2693253680572738,
            -36.39755151499185,
            0.27265554430312733
          ],
          "rotation": [
            0.0013651152012294826,
            -0.00017947116109318835,
            3.133352748948583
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
                15,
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
                  "width": 18,
                  "height": 30,
                  "depth": 16,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#6b7a8f",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.8,
                "roughness": 0.2,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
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
                  "name": "",
                  "position": [
                    -6,
                    35,
                    8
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
                      "width": 3,
                      "height": 20,
                      "depth": 3,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#6b7a8f",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.8,
                    "roughness": 0.2,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    -2,
                    35,
                    8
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
                      "width": 3,
                      "height": 20,
                      "depth": 3,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#6b7a8f",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.8,
                    "roughness": 0.2,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    2,
                    35,
                    8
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
                      "width": 3,
                      "height": 20,
                      "depth": 3,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#6b7a8f",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.8,
                    "roughness": 0.2,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    6,
                    35,
                    8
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
                      "width": 3,
                      "height": 20,
                      "depth": 3,
                      "widthSegments": 1,
                      "heightSegments": 1,
                      "depthSegments": 1
                    }
                  },
                  "material": {
                    "type": "MeshStandardMaterial",
                    "color": "#6b7a8f",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0.8,
                    "roughness": 0.2,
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
    "legL": {
      "name": "legL",
      "position": [
        -18,
        84,
        0
      ],
      "rotation": [
        -0.004641014841102332,
        -0.0009447950130506227,
        0.006771956985650998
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
            "color": "#081b3a",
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
            "color": "#081b3a",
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
            "color": "#f2c14e",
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
        18,
        84,
        0
      ],
      "rotation": [
        -0.014179956782989098,
        -0.0009424976347183128,
        -0.0072536376384072215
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
            "color": "#081b3a",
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
            "color": "#081b3a",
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
            "color": "#f2c14e",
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
        0.2693253680572738,
        -36.39755151499185,
        0.27265554430312733
      ],
      "rotation": [
        0.0013651152012294826,
        -0.00017947116109318835,
        3.133352748948583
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
            15,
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
              "width": 18,
              "height": 30,
              "depth": 16,
              "widthSegments": 1,
              "heightSegments": 1,
              "depthSegments": 1
            }
          },
          "material": {
            "type": "MeshStandardMaterial",
            "color": "#6b7a8f",
            "emissive": "#000000",
            "emissiveIntensity": 1,
            "metalness": 0.8,
            "roughness": 0.2,
            "transparent": false,
            "opacity": 1
          }
        },
        {
          "name": "",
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
              "name": "",
              "position": [
                -6,
                35,
                8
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
                  "width": 3,
                  "height": 20,
                  "depth": 3,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#6b7a8f",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.8,
                "roughness": 0.2,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                -2,
                35,
                8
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
                  "width": 3,
                  "height": 20,
                  "depth": 3,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#6b7a8f",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.8,
                "roughness": 0.2,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                2,
                35,
                8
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
                  "width": 3,
                  "height": 20,
                  "depth": 3,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#6b7a8f",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.8,
                "roughness": 0.2,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "",
              "position": [
                6,
                35,
                8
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
                  "width": 3,
                  "height": 20,
                  "depth": 3,
                  "widthSegments": 1,
                  "heightSegments": 1,
                  "depthSegments": 1
                }
              },
              "material": {
                "type": "MeshStandardMaterial",
                "color": "#6b7a8f",
                "emissive": "#000000",
                "emissiveIntensity": 1,
                "metalness": 0.8,
                "roughness": 0.2,
                "transparent": false,
                "opacity": 1
              }
            }
          ]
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
          -1.238618614330477,
          0.8027999999821215,
          0
        ],
        "rotation": [
          0,
          0.025588452010942543,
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
              -18,
              84,
              0
            ],
            "rotation": [
              -0.004641014841102332,
              -0.0009447950130506227,
              0.006771956985650998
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
                  "color": "#081b3a",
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
                  "color": "#081b3a",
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
                  "color": "#f2c14e",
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
              18,
              84,
              0
            ],
            "rotation": [
              -0.014179956782989098,
              -0.0009424976347183128,
              -0.0072536376384072215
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
                  "color": "#081b3a",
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
                  "color": "#081b3a",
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
                  "color": "#f2c14e",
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
              80.6499748607468,
              0
            ],
            "rotation": [
              0,
              0,
              0.02127999999999993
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
                  "color": "#081b3a",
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
                  "color": "#2f6fd0",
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
                  "color": "#f2c14e",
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
                  "color": "#f2c14e",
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
                  64.95596713369895,
                  0
                ],
                "rotation": [
                  0,
                  0.023400000000000087,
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
                      "color": "#f2c14e",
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
                  -30,
                  63.019987673438976,
                  0
                ],
                "rotation": [
                  -0.010830299101722713,
                  -0.01537420754153671,
                  -0.18980376803139054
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
                      "color": "#2f6fd0",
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
                  30,
                  65.07411145998412,
                  0
                ],
                "rotation": [
                  -0.007835655946357952,
                  0.004950080586388711,
                  0.09212733087503328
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
                      "color": "#2f6fd0",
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
                      0.2693253680572738,
                      -36.39755151499185,
                      0.27265554430312733
                    ],
                    "rotation": [
                      0.0013651152012294826,
                      -0.00017947116109318835,
                      3.133352748948583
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
                          15,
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
                            "width": 18,
                            "height": 30,
                            "depth": 16,
                            "widthSegments": 1,
                            "heightSegments": 1,
                            "depthSegments": 1
                          }
                        },
                        "material": {
                          "type": "MeshStandardMaterial",
                          "color": "#6b7a8f",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0.8,
                          "roughness": 0.2,
                          "transparent": false,
                          "opacity": 1
                        }
                      },
                      {
                        "name": "",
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
                            "name": "",
                            "position": [
                              -6,
                              35,
                              8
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
                                "width": 3,
                                "height": 20,
                                "depth": 3,
                                "widthSegments": 1,
                                "heightSegments": 1,
                                "depthSegments": 1
                              }
                            },
                            "material": {
                              "type": "MeshStandardMaterial",
                              "color": "#6b7a8f",
                              "emissive": "#000000",
                              "emissiveIntensity": 1,
                              "metalness": 0.8,
                              "roughness": 0.2,
                              "transparent": false,
                              "opacity": 1
                            }
                          },
                          {
                            "name": "",
                            "position": [
                              -2,
                              35,
                              8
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
                                "width": 3,
                                "height": 20,
                                "depth": 3,
                                "widthSegments": 1,
                                "heightSegments": 1,
                                "depthSegments": 1
                              }
                            },
                            "material": {
                              "type": "MeshStandardMaterial",
                              "color": "#6b7a8f",
                              "emissive": "#000000",
                              "emissiveIntensity": 1,
                              "metalness": 0.8,
                              "roughness": 0.2,
                              "transparent": false,
                              "opacity": 1
                            }
                          },
                          {
                            "name": "",
                            "position": [
                              2,
                              35,
                              8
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
                                "width": 3,
                                "height": 20,
                                "depth": 3,
                                "widthSegments": 1,
                                "heightSegments": 1,
                                "depthSegments": 1
                              }
                            },
                            "material": {
                              "type": "MeshStandardMaterial",
                              "color": "#6b7a8f",
                              "emissive": "#000000",
                              "emissiveIntensity": 1,
                              "metalness": 0.8,
                              "roughness": 0.2,
                              "transparent": false,
                              "opacity": 1
                            }
                          },
                          {
                            "name": "",
                            "position": [
                              6,
                              35,
                              8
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
                                "width": 3,
                                "height": 20,
                                "depth": 3,
                                "widthSegments": 1,
                                "heightSegments": 1,
                                "depthSegments": 1
                              }
                            },
                            "material": {
                              "type": "MeshStandardMaterial",
                              "color": "#6b7a8f",
                              "emissive": "#000000",
                              "emissiveIntensity": 1,
                              "metalness": 0.8,
                              "roughness": 0.2,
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
    health: 500,
    healthRegen: 4,
    armor: 20,
    magicResistance: 30,
    attackDamage: 55,
    attackRange: 550,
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
      slot: "Q",
      name: "Punho Blindado",
      shape: "linear",
      castTime: 0.25,
      speed: 1400,
      range: 550,
      targeting: "Direction",
      projectile: true,
      damageType: "PHYSICAL_DAMAGE",
      damage: 70,
      width: 90,
      length: 550,
      radius: 200,
      cooldown: 4,
      cost: 0,
    },
    {
      slot: "W",
      name: "Postura de Aço",
      shape: "self",
      castTime: 0.25,
      speed: null,
      range: 0,
      targeting: "Self",
      projectile: false,
      damageType: null,
      damage: 0,
      width: 0,
      length: 0,
      radius: 0,
      cooldown: 8,
      cost: 0,
    },
    {
      slot: "E",
      name: "Onda de Choque",
      shape: "cone",
      castTime: 0.25,
      speed: 1200,
      range: 650,
      targeting: "Direction",
      projectile: true,
      damageType: "PHYSICAL_DAMAGE",
      damage: 60,
      width: 100,
      length: 650,
      radius: 0,
      cooldown: 6,
      cost: 0,
    },
    {
      slot: "R",
      name: "Barreira de Impacto",
      shape: "self",
      castTime: 0.3,
      speed: null,
      range: 0,
      targeting: "Self",
      projectile: false,
      damageType: null,
      damage: 0,
      width: 0,
      length: 0,
      radius: 0,
      cooldown: 14,
      cost: 0,
    }  ]
};